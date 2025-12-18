/**
 * 低代码页面列表项（基础信息）
 */
export interface LowCodePageItem {
    pageId: string; // 页面唯一ID（主键，如：lc-page-123）
    pageName: string; // 页面名称（列表展示用）
    createTime: number; // 创建时间戳
    updateTime: number; // 更新时间戳
    isDeleted: boolean; // 软删除标记（低代码平台常用）
    creator: string; // 创建人（可选）
  }
  
  /**
   * 低代码页面配置（详细配置）
   */
  export interface LowCodePageConfig {
    pageId: string; // 关联页面列表的pageId（主键）
    schema: { // 低代码核心配置：页面Schema（自定义结构）
      components: Array<{ // 组件列表
        id: string; // 组件ID
        type: string; // 组件类型（如：button、input、form）
        props: Record<string, any>; // 组件属性
        children?: string[]; // 子组件ID
      }>;
      layout: Record<string, any>; // 布局配置
      styles: Record<string, any>; // 样式配置
    };
    version: number; // 配置版本号（用于回滚，可选）
    updateTime: number; // 配置更新时间
  }
  
  // 扩展：批量操作入参
  export type BatchPageItem = Array<Omit<LowCodePageItem, 'createTime' | 'updateTime'>>;