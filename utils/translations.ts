import { Language } from '../types';

interface TranslationStructure {
  navbar: {
    title: string;
    subtitle: string;
    points: string;
  };
  sidebar: {
    browse: string;
    tabs: {
      frames: string;
      avatars: string;
    };
    yourItems: string;
    equipped: string;
    inventory: string;
    categories: Record<string, string>;
    avatarCategories: Record<string, string>;
  };
  app: {
    items: string;
    customize: string;
    search: string;
    howItWorks: string;
    step1: string;
    step2: string;
    step3: string;
    note: string;
    footer: string;
  };
  grid: {
    purchased: string;
    free: string;
    points: string;
    prev: string;
    next: string;
  };
  editor: {
    preview: string;
    clickUpload: string;
    changeImage: string;
    uploadAvatar: string;
    selectLolAvatar: string;
    lolAvatarTitle: string;
    randomize: string;
    close: string;
    saveAvatar: string;
    processing: string;
    purchase: string;
    free: string;
    notEnough: string;
    sizeInfo: string;
    item: string;
  };
}

export const translations: Record<Language, TranslationStructure> = {
  en: {
    navbar: {
      title: "Avatar Panda",
      subtitle: "",
      points: "Points"
    },
    sidebar: {
      browse: "Browse items",
      tabs: {
        frames: "Avatar Frames",
        avatars: "Avatars"
      },
      yourItems: "Your Items",
      equipped: "Currently Equipped",
      inventory: "Inventory",
      categories: {
        Featured: "Featured",
        "Sci-Fi": "Sci-Fi",
        RPG: "RPG",
        Action: "Action",
        Anime: "Anime",
        Horror: "Horror",
        Retro: "Retro",
        Nature: "Nature",
        Minimal: "Minimal"
      },
      avatarCategories: {
        All: "All",
        Champions: "Champions",
        Companions: "Companions",
        Events: "Events",
        Abstract: "Abstract"
      }
    },
    app: {
        items: "Items",
        customize: "Customize your profile presence",
        search: "Search items...",
        howItWorks: "How it works",
        step1: "1. Upload your avatar or select a LoL icon.",
        step2: "2. Select a frame. Purchase if necessary.",
        step3: "3. Download the composite image.",
        note: "Note: This is a fan-made tool. Assets are recreated for demonstration purposes.",
        footer: "Not affiliated with Valve Corporation or Riot Games."
    },
    grid: {
        purchased: "Purchased",
        free: "Free",
        points: "Points",
        prev: "Prev",
        next: "Next"
    },
    editor: {
        preview: "Preview",
        clickUpload: "Click to Upload",
        changeImage: "Change Image",
        uploadAvatar: "Upload Image",
        selectLolAvatar: "Select LoL Avatar",
        lolAvatarTitle: "Select League of Legends Avatar",
        randomize: "Randomize",
        close: "Close",
        saveAvatar: "Save Avatar",
        processing: "Processing...",
        purchase: "Purchase",
        free: "Free",
        notEnough: "Not enough points",
        sizeInfo: "Preview size: 184x184px\nExport size: 512x512px",
        item: "Item"
    }
  },
  zh: {
    navbar: {
      title: "Avatar Panda",
      subtitle: "",
      points: "点数"
    },
    sidebar: {
      browse: "浏览物品",
      tabs: {
        frames: "头像框",
        avatars: "头像"
      },
      yourItems: "你的物品",
      equipped: "当前装备",
      inventory: "库存",
      categories: {
        Featured: "精选",
        "Sci-Fi": "科幻",
        RPG: "角色扮演",
        Action: "动作",
        Anime: "动漫",
        Horror: "恐怖",
        Retro: "复古",
        Nature: "自然",
        Minimal: "极简"
      },
      avatarCategories: {
        All: "全部",
        Champions: "英雄",
        Companions: "伙伴",
        Events: "活动",
        Abstract: "抽象"
      }
    },
    app: {
        items: "物品",
        customize: "自定义你的个人资料",
        search: "搜索物品...",
        howItWorks: "如何使用",
        step1: "1. 上传本地头像或选择 LOL 头像。",
        step2: "2. 选择一个边框。如果需要的话购买。",
        step3: "3. 下载合成后的图片。",
        note: "注：这是一个粉丝制作的工具。资产仅供演示。",
        footer: "不隶属于 Valve Corporation 或 Riot Games。"
    },
    grid: {
        purchased: "已购买",
        free: "免费",
        points: "点数",
        prev: "上一页",
        next: "下一页"
    },
    editor: {
        preview: "预览",
        clickUpload: "点击上传",
        changeImage: "更换图片",
        uploadAvatar: "上传图片",
        selectLolAvatar: "选择 LOL 头像",
        lolAvatarTitle: "选择英雄联盟头像",
        randomize: "随机组合",
        close: "关闭",
        saveAvatar: "保存头像",
        processing: "处理中...",
        purchase: "购买",
        free: "免费",
        notEnough: "点数不足",
        sizeInfo: "预览尺寸：184x184px\n导出尺寸：512x512px",
        item: "物品"
    }
  }
};