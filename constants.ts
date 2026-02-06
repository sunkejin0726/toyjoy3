
import { Toy, AppScreen } from './types';

export const MOCK_TOYS: Toy[] = [
  {
    id: '1',
    name: '木质小火车',
    ageRange: '3-6 岁',
    pricePerDay: 15,
    originalPrice: 20,
    deposit: 100,
    rating: 4.8,
    reviews: 120,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzeJQougdL6kJAnrUXEw3eOfM-_Y2s4E4xujieVPg15R4VHwATkwIgUHqygtpCwxOpTYwBauaF7qYapDmKN30RfeRBXUVn5FuYiw3MlpQ7j4nKYW3AmpYw_hWEUvPezi9R6j-zG_DmqRm6BvzKZDmINUUFk8gov_nQmMwSkEqwn1Ak0WBOx2LyPl_iZHXeTlB40p6gy0iSzJwOak5oT4-u74yquPn7Qtl_smHfw7rd-ZTfxzWN7qBFGI22LUDxqcjKB9_Wn9bSvHg0',
    category: '积木',
    description: '经典木制小火车套装，由优质可持续木材制成。非常适合发展精细运动技能和手眼协调能力。',
    brand: 'Classic World',
    material: '优质实木',
    partsCount: '12 件',
    weight: '0.8 kg',
    recentReviews: [
      { userName: '萌萌哒', avatar: 'https://i.pravatar.cc/150?u=1', rating: 5, date: '2023-11-20', comment: '木头质感非常好，没有倒刺，宝宝很喜欢！' },
      { userName: '木木三', avatar: 'https://i.pravatar.cc/150?u=2', rating: 4, date: '2023-11-15', comment: '快递很快，消毒后的味道淡淡的，很安心。' }
    ]
  },
  {
    id: '2',
    name: '抱抱熊',
    ageRange: '0-3 岁',
    pricePerDay: 8,
    originalPrice: 12,
    deposit: 50,
    rating: 4.9,
    reviews: 85,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNxUNyqgEDaN9s4MMpVtp3HH15GGJbqgqj7KP5Z37EVYmiF2-2xky1SGOG32gJyn6NxiXE9LxAtrM3GBaZUuG6rpi7dJJMPtJOUWsv1lh-0bto8iDaZ25LvD2cXjVVdUAbner2r2o6hsa4KHzUIuP8X19DLhasRliX31tuJ8hOPMZeHBI2IxAtHa4dgW903u4AR8wpJfe9at84Dq9g9_h0GUZVlmqIbpTWtVmqw-E7Y1mB6QXnW1iTrt4mhoRvNZRcz1T8S8tRAXYa',
    category: '毛绒',
    description: '超柔软、可爱的抱抱熊。采用低过敏性材料，适合婴儿玩耍。',
    brand: 'Jellycat',
    material: '涤纶纤维',
    weight: '0.3 kg',
    recentReviews: [
      { userName: 'Sunny', avatar: 'https://i.pravatar.cc/150?u=3', rating: 5, date: '2023-10-12', comment: '真的超级柔软，正品保证。' }
    ]
  },
  {
    id: '3',
    name: '乐高得宝小镇',
    ageRange: '2-5 岁',
    pricePerDay: 5,
    originalPrice: 8,
    deposit: 100,
    rating: 4.9,
    reviews: 128,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgqLsG16ztts266QZ7SSEgKuWFHarZMJGuRrseEi5Mgn1e4nFGSP3oZBsJ0HGM3UTbRvAsw49ycw1TO8DaYocUQ1kNzcILU4wHR1MWHOrYk9EBstrqjeHwUFa3_sDS0cE-3qm2jcDP_FN8WU2nJHvI1A-nkUqP8XNWUEGJC_gtR8SBZL9gbHQOtZfXrt5UBFQ6CGtJ5D2Wjulw5j5086mvteY9-5txVWnxsi_MIxaWzxVTk_yaUsmwHHvfJlx7TIOSUPcm9xA_iW8J',
    category: '益智',
    description: '这款丰富多彩的乐高得宝积木系列能够激发幼儿的想象力，帮助他们构建心中的小镇。',
    brand: 'LEGO 乐高',
    material: 'ABS 塑料',
    partsCount: '85 件',
    weight: '1.2 kg',
    recentReviews: [
      { userName: '乐高迷', avatar: 'https://i.pravatar.cc/150?u=4', rating: 5, date: '2023-11-22', comment: '大颗粒适合小孩子，不会吞咽，安全性高。' }
    ]
  },
  {
    id: '4',
    name: 'Hape 敲琴滑塔',
    ageRange: '1-3 岁',
    pricePerDay: 12,
    originalPrice: 18,
    deposit: 80,
    rating: 4.7,
    reviews: 64,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOCN8A1f37uH8OqYk996D7y8XnU8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3',
    category: '益智',
    description: '集敲琴、滑梯、小球于一体，锻炼宝宝的手眼协调能力。',
    brand: 'Hape',
    material: '木质+环保塑料',
    recentReviews: []
  },
  {
    id: '5',
    name: 'VTech 益智学步车',
    ageRange: '6-18 个月',
    pricePerDay: 9,
    originalPrice: 15,
    deposit: 60,
    rating: 4.8,
    reviews: 210,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc-D8E9F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z808182838485868788898A8B8C8D8E8F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z80818283',
    category: '益智',
    description: '帮助宝宝学习走路，同时带有丰富的音乐和早教按钮。',
    brand: 'VTech',
    material: 'ABS 塑料',
    recentReviews: []
  },
  {
    id: '6',
    name: 'Fisher-Price 费雪叠叠乐',
    ageRange: '0-12 个月',
    pricePerDay: 3,
    originalPrice: 6,
    deposit: 20,
    rating: 4.9,
    reviews: 500,
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd-E9F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z808182838485868788898A8B8C8D8E8F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z80818283',
    category: '积木',
    description: '经典的叠叠圈玩具，色彩鲜艳，适合锻炼宝宝的抓握和认知。',
    brand: 'Fisher-Price',
    material: '环保塑料',
    recentReviews: []
  }
];

export const CATEGORIES = [
  { name: '益智', icon: 'school', color: 'primary' },
  { name: '积木', icon: 'construction', color: 'blue' },
  { name: '户外', icon: 'park', color: 'green' },
  { name: '角色扮演', icon: 'styler', color: 'purple' },
  { name: '艺术', icon: 'palette', color: 'pink' },
  { name: '音乐', icon: 'music_note', color: 'orange' }
];

export const AGE_FILTERS = [
  { label: '0-12 个月', color: 'pastel-blue', text: 'blue-700' },
  { label: '1-3 岁', color: 'pastel-green', text: 'green-700' },
  { label: '3-6 岁', color: 'pastel-yellow', text: 'yellow-700' },
  { label: '6岁以上', color: 'pastel-pink', text: 'pink-700' }
];
