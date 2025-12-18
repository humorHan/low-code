import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { LowCodePageItem, LowCodePageConfig, BatchPageItem } from './types';

// 常量配置（低代码平台可抽离到.env）
const DB_NAME = 'LowCodeDB';
const DB_VERSION = 1;
const STORE_PAGE_LIST = 'pageList'; // 页面列表仓库
const STORE_PAGE_CONFIG = 'pageConfig'; // 页面配置仓库

// 单例DB实例
let dbInstance: IDBPDatabase | null = null;


/**
 * 初始化IndexedDB（单例+版本管理）
 */
const initDB = async (): Promise<IDBPDatabase> => {
  if (dbInstance) return dbInstance;

  try {
    const db = await openDB<DBSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        // 1. 创建页面列表仓库：主键pageId
        if (!db.objectStoreNames.contains(STORE_PAGE_LIST)) {
          db.createObjectStore(STORE_PAGE_LIST, { keyPath: 'pageId' });
        }
        // 2. 创建页面配置仓库：主键pageId（与列表一一对应）
        if (!db.objectStoreNames.contains(STORE_PAGE_CONFIG)) {
          db.createObjectStore(STORE_PAGE_CONFIG, { keyPath: 'pageId' });
        }
      },
    });
    dbInstance = db;
    // 初始化时预加载列表到内存（低代码列表高频访问）
    return db;
  } catch (error) {
    console.error('低代码DB初始化失败，降级到localStorage:', error);
    return null as any;
  }
};


// ====================== 页面列表操作 API ======================
/**
 * 获取所有页面列表（优先内存缓存）
 */
export const getLowCodePageList = async (): Promise<LowCodePageItem[]> => {

  const db = await initDB();
  try {
    if (db) {
      const list = await db.getAll<LowCodePageItem>(STORE_PAGE_LIST);
      const validList = list.filter(item => !item.isDeleted);
      return validList;
    }
  } catch (error) {
    console.error('读取页面列表失败:', error);
  }

  // 降级到localStorage
  try {
    const localList = localStorage.getItem('lowCodePageList');
    const validList = localList ? JSON.parse(localList).filter((item: LowCodePageItem) => !item.isDeleted) : [];
    return validList;
  } catch (error) {
    return [];
  }
};

/**
 * 新增页面（列表+默认配置）
 * @param pageItem 页面基础信息（无需传时间戳，自动生成）
 */
export const addLowCodePage = async (pageItem: Omit<LowCodePageItem, 'createTime' | 'updateTime' | 'isDeleted'>): Promise<void> => {
  const now = Date.now();
  const newPageItem: LowCodePageItem = {
    ...pageItem,
    createTime: now,
    updateTime: now,
    isDeleted: false,
  };
  // 2. 写入DB
  const db = await initDB();
  try {
    if (db) {
      await db.put(STORE_PAGE_LIST, newPageItem);
      // 自动创建默认配置（低代码新增页面默认空配置）
      await addLowCodePageConfig({
        pageId: pageItem.pageId,
        schema: { components: [], layout: {}, styles: {} },
        version: 1,
        updateTime: now,
      });
      return;
    }
  } catch (error) {
    console.error('新增页面失败:', error);
  }
  // 降级写入localStorage
  try {
    const localList = JSON.parse(localStorage.getItem('lowCodePageList') || '[]');
    localList.push(newPageItem);
    localStorage.setItem('lowCodePageList', JSON.stringify(localList));
  } catch (error) {
    console.error('localStorage新增页面失败:', error);
  }
};

/**
 * 删除页面（软删除）+ 同步删除配置
 */
export const deleteLowCodePage = async (pageId: string): Promise<void> => {
  // 2. 写入DB（软删除列表 + 硬删除配置）
  const db = await initDB();
  try {
    if (db) {
      // 软删除列表项
      const pageItem = await db.get<LowCodePageItem>(STORE_PAGE_LIST, pageId);
      if (pageItem) {
        await db.put(STORE_PAGE_LIST, { ...pageItem, isDeleted: true, updateTime: Date.now() });
      }
      // 硬删除配置（低代码删除页面一般不保留配置）
      await db.delete(STORE_PAGE_CONFIG, pageId);
      return;
    }
  } catch (error) {
    console.error('删除页面失败:', error);
  }
  // 降级处理
  try {
    const localList = JSON.parse(localStorage.getItem('lowCodePageList') || '[]');
    const newList = localList.map((item: LowCodePageItem) => 
      item.pageId === pageId ? { ...item, isDeleted: true } : item
    );
    localStorage.setItem('lowCodePageList', JSON.stringify(newList));
    // 删除配置
    const localConfig = JSON.parse(localStorage.getItem('lowCodePageConfig') || '{}');
    delete localConfig[pageId];
    localStorage.setItem('lowCodePageConfig', JSON.stringify(localConfig));
  } catch (error) {
    console.error('localStorage删除页面失败:', error);
  }
};

// ====================== 页面配置操作 API ======================
/**
 * 获取单个页面配置（列表点击进入配置页时调用）
 * @param pageId 页面ID
 */
export const getLowCodePageConfig = async (pageId: string): Promise<LowCodePageConfig | null> => {
  // 2. 读DB
  const db = await initDB();
  try {
    if (db) {
      const config = await db.get<LowCodePageConfig>(STORE_PAGE_CONFIG, pageId);
      if (config) {
        return config;
      }
    }
  } catch (error) {
    console.error(`读取页面${pageId}配置失败:`, error);
  }
  // 3. 降级读localStorage
  try {
    const localConfig = JSON.parse(localStorage.getItem('lowCodePageConfig') || '{}');
    if (localConfig[pageId]) {
      return localConfig[pageId];
    }
  } catch (error) {
    console.error(`localStorage读取${pageId}配置失败:`, error);
  }
  return null;
};

/**
 * 新增页面配置（仅初始化时调用）
 */
export const addLowCodePageConfig = async (config: LowCodePageConfig): Promise<void> => {
  const db = await initDB();
  try {
    if (db) {
      await db.put(STORE_PAGE_CONFIG, config);
      return;
    }
  } catch (error) {
    console.error('新增页面配置失败:', error);
  }
  // 降级写入
  try {
    const localConfig = JSON.parse(localStorage.getItem('lowCodePageConfig') || '{}');
    localConfig[config.pageId] = config;
    localStorage.setItem('lowCodePageConfig', JSON.stringify(localConfig));
  } catch (error) {
    console.error('localStorage新增配置失败:', error);
  }
};

/**
 * 保存/更新页面配置（配置页核心操作）
 * @param pageId 页面ID
 * @param schema 新的配置Schema（仅传变化的部分）
 */
export const saveLowCodePageConfig = async (pageId: string, schema: LowCodePageConfig['schema']): Promise<void> => {
  const now = Date.now();
  // 1. 获取旧配置
  const oldConfig = await getLowCodePageConfig(pageId);
  // 2. 生成新配置（版本号+1，更新时间）
  const newConfig: LowCodePageConfig = {
    pageId,
    schema,
    version: oldConfig ? oldConfig.version + 1 : 1,
    updateTime: now,
  };
  // 5. 写入DB
  const db = await initDB();
  try {
    if (db) {
      // 事务：原子更新配置 + 列表（保证数据一致性）
      await db.transaction('rw', [STORE_PAGE_CONFIG, STORE_PAGE_LIST], async (tx) => {
        // 通过事务对象 tx 操作仓库，而非直接用 db 实例
        await tx.store(STORE_PAGE_CONFIG).put(newConfig);
        const pageItem = await tx.store(STORE_PAGE_LIST).get(pageId);
        if (pageItem) {
          await tx.store(STORE_PAGE_LIST).put({ ...pageItem, updateTime: now });
        }
      });
      return;
    }
  } catch (error) {
    console.error(`保存页面${pageId}配置失败:`, error);
  }
  // 6. 降级写入localStorage
  try {
    // 更新配置
    const localConfig = JSON.parse(localStorage.getItem('lowCodePageConfig') || '{}');
    localConfig[pageId] = newConfig;
    localStorage.setItem('lowCodePageConfig', JSON.stringify(localConfig));
    // 更新列表
    const localList = JSON.parse(localStorage.getItem('lowCodePageList') || '[]');
    const newList = localList.map((item: LowCodePageItem) => 
      item.pageId === pageId ? { ...item, updateTime: now } : item
    );
    localStorage.setItem('lowCodePageList', JSON.stringify(newList));
  } catch (error) {
    console.error('localStorage保存配置失败:', error);
  }
};

/**
 * 销毁DB连接（退出低代码平台时调用）
 */
export const destroyLowCodeDB = async (): Promise<void> => {
  if (dbInstance) {
    await dbInstance.close();
    dbInstance = null;
  }
};