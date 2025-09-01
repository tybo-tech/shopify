import { IMAGE_PLACEHOLDER, SHOPIFY_FILES } from './settings';
const PRODUCT_IMAGE =
  'https://eyeintheskysa.co.za/api/api/upload/uploads/1715756455olarm4g_900x900.webp';
const image: SectionInput = {
  type: 'image',
  name: 'Image',
  defaultValue: IMAGE_PLACEHOLDER,
};
const imageWidthPc: SectionInput = {
  type: 'text',
  name: 'Pc Image Width',
  defaultValue: IMAGE_PLACEHOLDER,
};
const imageWidthPhone: SectionInput = {
  type: 'text',
  name: 'Phone Image Width',
  defaultValue: IMAGE_PLACEHOLDER,
};
const bodyTextColor: SectionInput = {
  type: 'color',
  name: 'Body Text Color',
  defaultValue: 'black',
};
const sectionBackground: SectionInput = {
  type: 'color',
  name: 'Section Background',
  defaultValue: '#ea896d',
};
const headingColor: SectionInput = {
  type: 'color',
  name: 'Heading Color',
  defaultValue: 'black',
};
const introTextColor: SectionInput = {
  type: 'color',
  name: 'Intro Text Color',
  defaultValue: 'black',
};
const introText: SectionInput = {
  type: 'textarea',
  name: 'Intro Text',
  defaultValue:
    'Take a visual journey through our diverse and inspiring photo collection.',
};
const bodyText: SectionInput = {
  type: 'textarea',
  name: 'Body Text',
  defaultValue:
    'Take a visual journey through our diverse and inspiring photo collection.',
};
const headingText: SectionInput = {
  type: 'textarea',
  name: 'Heading',
  defaultValue: 'This is a heading',
};
const buttonText: SectionInput = {
  type: 'text',
  name: 'Button Text',
  defaultValue: 'Read More',
};

const buttonLink: SectionInput = {
  type: 'text',
  name: 'Button Link',
  defaultValue: '/home/about-us',
};
export const SECTIONS: SectionConfig[] = [
  {
    type: 'hero-shopping',
    name: 'Hero Shopping',
    image: SHOPIFY_FILES.hero_shopping,
    isArray: false,
    inputs: [
      {
        type: 'image-links',
        name: 'image-links',
        defaultValue: {
          slider: [
            {
              url: PRODUCT_IMAGE,
              alt: '/home/shop',
            },
            {
              url: PRODUCT_IMAGE,
              alt: '/home/shop',
            },
            {
              url: PRODUCT_IMAGE,
              alt: '/home/shop',
            },
          ],
          slider2: [
            {
              url: PRODUCT_IMAGE,
              alt: '/home/shop',
            },
            {
              url: PRODUCT_IMAGE,
              alt: '/home/shop',
            },
            {
              url: PRODUCT_IMAGE,
              alt: '/home/shop',
            },
            {
              url: PRODUCT_IMAGE,
              alt: '/home/shop',
            },
          ],
        },
      },
    ],
  },
  {
    type: 'hero-slider',
    name: 'Hero Slider',
    image: IMAGE_PLACEHOLDER,
    isArray: true,
    inputs: [
      {
        type: 'slides',
        name: 'slides',
        defaultValue: [
          {
            text: 'Welcome to Sethele Trading Pty Ltd',
            image: 'https://store.tybo.co.za/files/bg-school.webp',
            subText:
              'Your Go-To for Personalized Perfection: School, Safety, Gifts & Sports!',
            link: '/shop',
            label: 'Explore our products',
          },
          {
            text: 'Sports Clothing - under TS Sports brand',
            image: 'https://store.tybo.co.za/files/sethele-sport.webp',
            subText:
              'Our curated collection of sports clothing is designed to elevate your performance, inspire confidence, and express your unique athletic identity.',
            link: '/shop',
            label: 'See by yourself',
          },
          // Add more slides as needed
        ],
      },
    ],
  },
  {
    type: 'center-hero',
    name: 'Center hero',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      {
        ...headingText,
        defaultValue:
          'This is a customizable heading that introduces your section',
      },
      { ...headingColor },
      {
        ...bodyText,
        defaultValue: `
        This is a customizable body text that provides detailed information about your section. 
        You can use this space to describe your company, products, or any other relevant content. 
        Feel free to customize this text to suit your needs.
        `,
      },
      { ...bodyTextColor },
      { type: 'color', name: 'Body Text Color', defaultValue: 'black' },
      { ...image },
      { ...imageWidthPc },
      { ...imageWidthPhone },
      { ...buttonText, defaultValue: 'See our work' },
      { ...buttonLink, defaultValue: '/home/our-work' },
    ],
  },
  {
    type: 'feature-intro1',
    name: 'Feature intro',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      {
        ...headingText,
        defaultValue:
          'This is a customizable heading that introduces your section',
      },
      { ...headingColor },
      {
        ...bodyText,
        defaultValue: `
        This is a customizable body text that provides detailed information about your section. 
        You can use this space to describe your company, products, or any other relevant content. 
        Feel free to customize this text to suit your needs.
        `,
      },
      { ...bodyTextColor },
      { ...buttonText, defaultValue: 'Read More' },
      { ...buttonLink, defaultValue: '/home/about-us' },
    ],
  },
  {
    type: 'brands',
    name: 'Brands',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      {
        ...headingText,
        defaultValue: 'OUR BRANDS',
      },
      { ...headingColor },
      { ...sectionBackground, name: 'Card fill' },
      { ...bodyTextColor, name: 'Card text color' },
    ],
  },
  {
    type: 'about-details',
    name: 'about-details',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      {
        ...headingText,
        defaultValue: 'About Us',
      },
      { ...headingColor },
      { ...sectionBackground, name: 'Card fill' },
      { ...bodyTextColor, name: 'Card text color' },
    ],
  },
  {
    type: 'collection-group',
    name: 'Collection Group',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      {
        type: 'catergory',
        name: 'Select Category',
        defaultValue: '',
      },
    ],
  },
  {
    type: 'hero-2-cols',
    name: 'Tow columns Hero',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      { ...image },
      { ...imageWidthPc },
      { ...imageWidthPhone },
      {
        ...headingText,
        defaultValue:
          'This is a customizable heading that introduces your section',
      },
      { ...headingColor },
      {
        ...bodyText,
        defaultValue: `
        This is a customizable body text that provides detailed information about your section. 
        You can use this space to describe your company, products, or any other relevant content. 
        Feel free to customize this text to suit your needs.
        `,
      },
      { ...bodyTextColor },
      { ...buttonText, defaultValue: 'Read More' },
      { ...buttonLink, defaultValue: '/home/about-us' },
    ],
  },
  {
    type: 'featured-products',
    name: 'Featured products',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'Our Work' },
      { ...headingColor },
      {
        ...introText,
        defaultValue: `
          Welcome to our comprehensive collection of products. Explore 
          a wide range of high-quality items carefully curated 
          to meet your needs and preferences. Whether you're 
          looking for innovative gadgets, stylish apparel,
           or essential accessories, you're sure to find something you'll love.
          `,
      },
      { ...introTextColor },
      { ...buttonText, defaultValue: 'View all products' },
      { ...buttonLink, defaultValue: '/home/shop' },
    ],
  },
  {
    type: 'featured-categories',
    name: 'Featured categories',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'See All' },
      { ...headingColor },
      {
        ...introText,
        defaultValue: '',
      },
      { ...introTextColor },
      { ...buttonText, defaultValue: 'View all products' },
      { ...buttonLink, defaultValue: '/home/shop' },
    ],
  },
  {
    type: 'featured-categories',
    name: 'Featured categories',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'See All' },
      { ...headingColor },
      {
        ...introText,
        defaultValue: '',
      },
      { ...introTextColor },
      { ...buttonText, defaultValue: 'View all categories' },
      { ...buttonLink, defaultValue: '/home/categories' },
    ],
  },
  {
    type: 'all-categories',
    name: 'All categories',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'See All' },
      { ...headingColor },
      {
        ...introText,
        defaultValue: '',
      },
      { ...introTextColor },
      { ...buttonText, defaultValue: '' },
      { ...buttonLink, defaultValue: '/home/shop' },
    ],
  },
  {
    type: 'all-products',
    name: 'All products',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'All products' },
      { ...headingColor },
      {
        ...introText,
        defaultValue: `
          Welcome to our comprehensive collection of products. Explore 
          a wide range of high-quality items carefully curated 
          to meet your needs and preferences. Whether you're 
          looking for innovative gadgets, stylish apparel,
           or essential accessories, you're sure to find something you'll love.
          `,
      },
      { ...introTextColor },
      { ...buttonText, defaultValue: 'View all products' },
      { ...buttonLink, defaultValue: '/home/shop' },
    ],
  },
  {
    type: 'gallery',
    name: 'Gallery',
    image: IMAGE_PLACEHOLDER,
    isArray: true,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'Our Work' },
      { ...headingColor },
      {
        ...introText,
        defaultValue:
          'Take a visual journey through our diverse and inspiring photo collection.',
      },
      { ...introTextColor },
      { ...buttonText, defaultValue: 'Explore More' },
      { ...buttonLink, defaultValue: '/home/our-work' },
    ],
  },
  {
    type: 'contact-form',
    name: 'Contact form',
    image: IMAGE_PLACEHOLDER,
    isArray: true,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'Contact us' },
      { ...headingColor },
      { ...introTextColor },
    ],
  },
  {
    type: 'join-as-owner',
    name: 'Join as owner',
    image: IMAGE_PLACEHOLDER,
    isArray: false,
    inputs: [
      { ...sectionBackground },
      {
        ...headingText,
        defaultValue:
          'This is a customizable heading that introduces your section',
      },
      { ...headingColor },
      {
        ...bodyText,
        defaultValue: `
        This is a customizable body text that provides detailed information about your section. 
        You can use this space to describe your company, products, or any other relevant content. 
        Feel free to customize this text to suit your needs.
        `,
      },
      { ...bodyTextColor },
      { ...buttonText, defaultValue: 'Read More' },
      { ...buttonLink, defaultValue: '/home/about-us' },
    ],
  },

  {
    type: 'feature-cards',
    name: 'Feature Cards',
    image: IMAGE_PLACEHOLDER,
    isArray: true,
    inputs: [
      { ...sectionBackground },
      { ...headingText, defaultValue: 'Our Work' },
      { ...headingColor },
      {
        type: 'cards',
        name: 'cards',
        defaultValue: [
          {
            title: 'Card 1',
            description:
              'This is the first feature card with a customizable title and description.',
            icon: 'fa-icon1', // Font Awesome icon class
          },
          {
            title: 'Card 2',
            description:
              'This is the second feature card with a customizable title and description.',
            icon: 'fa-icon2', // Font Awesome icon class
          },
          {
            title: 'Card 3',
            description:
              'This is the third feature card with a customizable title and description.',
            icon: 'fa-icon2', // Font Awesome icon class
          },
          // Add more cards as needed
        ],
      },
    ],
  },
];

export interface SectionConfig {
  type: string;
  name: string;
  image: string;
  isArray: boolean;
  inputs: SectionInput[];
}

export interface SectionInput {
  name: string;
  type:
    | 'text'
    | 'color'
    | 'image-links'
    | 'textarea'
    | 'file'
    | 'select'
    | 'number'
    | 'slides'
    | 'socialMedia'
    | 'cards'
    | 'image'
    | 'catergory'
    | 'links';
  defaultValue?: any;
}
