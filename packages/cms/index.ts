// Mock CMS implementation to fix build errors
// This replaces the broken basehub dependency

export type PostMeta = {
  _slug: string;
  _title: string;
  authors?: Array<{
    _title: string;
    avatar?: {
      url: string;
      width: number;
      height: number;
      alt: string;
      blurDataURL?: string;
    };
    xUrl?: string;
  }>;
  categories?: Array<{
    _title: string;
  }>;
  date?: string;
  description?: string;
  image?: {
    url: string;
    width: number;
    height: number;
    alt: string;
    blurDataURL?: string;
  };
};

export type Post = PostMeta & {
  body?: {
    plainText?: string;
    json?: {
      content?: any;
      toc?: any;
    };
    readingTime?: number;
  };
};

export type LegalPostMeta = {
  _slug: string;
  _title: string;
  description?: string;
};

export type LegalPost = LegalPostMeta & {
  body?: {
    plainText?: string;
    json?: {
      content?: any;
      toc?: any;
    };
    readingTime?: number;
  };
};

// Mock data for development
const mockPost: Post = {
  _slug: 'mock-post',
  _title: 'Mock Post',
  description: 'This is a mock post for development',
  date: new Date().toISOString(),
  image: {
    url: '/placeholder.jpg',
    width: 800,
    height: 600,
    alt: 'Mock image',
  },
  body: {
    plainText: 'Mock content',
    json: {
      content: [],
      toc: [],
    },
    readingTime: 5,
  },
};

const mockLegalPost: LegalPost = {
  _slug: 'mock-legal',
  _title: 'Mock Legal Page',
  description: 'This is a mock legal page for development',
  body: {
    plainText: 'Mock legal content',
    json: {
      content: [],
      toc: [],
    },
    readingTime: 3,
  },
};

export const blog = {
  postsQuery: {},
  latestPostQuery: {},
  postQuery: (slug: string) => ({}),
  getPosts: async (): Promise<PostMeta[]> => {
    return [mockPost];
  },
  getLatestPost: async (): Promise<Post | null> => {
    return mockPost;
  },
  getPost: async (slug: string): Promise<Post | null> => {
    return mockPost;
  },
};

export const legal = {
  postsQuery: {},
  latestPostQuery: {},
  postQuery: (slug: string) => ({}),
  getPosts: async (): Promise<LegalPost[]> => {
    return [mockLegalPost];
  },
  getLatestPost: async (): Promise<LegalPost | null> => {
    return mockLegalPost;
  },
  getPost: async (slug: string): Promise<LegalPost | null> => {
    return mockLegalPost;
  },
};
