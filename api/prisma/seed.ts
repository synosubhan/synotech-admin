import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Admin@123456', 12);

  await prisma.user.upsert({
    where: { email: 'admin@synotechvision.com' },
    update: {},
    create: {
      email: 'admin@synotechvision.com',
      passwordHash,
      name: 'Super Admin',
      role: Role.SUPER_ADMIN,
    },
  });

  await prisma.homePage.upsert({
    where: { id: 'home' },
    update: {},
    create: {
      id: 'home',
      hero: {
        badge: 'Enterprise Technology Partner',
        title: 'Transforming Business Through Intelligent Technology',
        titleHighlight: 'Intelligent Technology',
        description:
          'SynoTech Vision delivers world-class enterprise solutions — from database migration for Qatar Rail to corporate platforms for Al Rai Pharma.',
        primaryCta: { label: 'Explore Services', href: 'services.html' },
        secondaryCta: { label: 'Contact Us', href: 'contact.html' },
      },
      stats: [
        { value: 50, suffix: '+', label: 'Projects Delivered' },
        { value: 15, suffix: '+', label: 'Industries Served' },
        { value: 10, suffix: '+', label: 'Years Experience' },
      ],
      sections: {},
    },
  });

  await prisma.aboutPage.upsert({
    where: { id: 'about' },
    update: {},
    create: {
      id: 'about',
      hero: {
        title: 'About SynoTech Vision',
        description:
          'Engineering digital excellence for enterprises that demand the highest standards of technology delivery.',
      },
      story: {
        label: 'Our Story',
        title: 'A Vision for Enterprise Technology',
        paragraphs: [
          'Founded in Hyderabad, India, SynoTech Vision was built on a simple belief: every enterprise deserves technology solutions as sophisticated as the world\'s leading consultancies provide.',
          'From our headquarters in Al Hasnath Colony, we serve clients across the Middle East and Asia, including prestigious organizations like Qatar Rail and Al Rai Pharma.',
        ],
      },
      mission: {
        icon: '🎯',
        title: 'Our Mission',
        description: 'Empower enterprises with technology that transforms operations and accelerates growth.',
      },
      stats: [
        { value: 50, suffix: '+', label: 'Projects Completed' },
        { value: 15, suffix: '+', label: 'Industries Served' },
        { value: 10, suffix: '+', label: 'Years Experience' },
        { value: 100, suffix: '%', label: 'Client Satisfaction' },
      ],
      values: [],
    },
  });

  await prisma.contactSettings.upsert({
    where: { id: 'contact' },
    update: {},
    create: {
      id: 'contact',
      phone: '+91 89786 22144',
      email: 'info@synotechvision.com',
      address: 'Al Hasnath Colony\nHyderabad, Telangana 500008\nIndia',
      businessHours: 'Monday – Friday: 9:00 AM – 6:00 PM IST\nSaturday: 10:00 AM – 2:00 PM IST',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=Al+Hasnath+Colony+Hyderabad+Telangana+500008&output=embed',
    },
  });

  await prisma.websiteSettings.upsert({
    where: { id: 'website' },
    update: {},
    create: {
      id: 'website',
      siteName: 'SynoTech Vision',
      tagline: 'Enterprise Technology Solutions',
      logoUrl: '/assets/images/logo.jpeg',
      faviconUrl: '/assets/images/favicon.png',
      footerText: 'Premium enterprise technology solutions.',
      socialLinks: {},
    },
  });

  const seoPages = [
    { pageKey: 'home', title: 'SynoTech Vision | Enterprise Technology Solutions' },
    { pageKey: 'about', title: 'About Us | SynoTech Vision' },
    { pageKey: 'services', title: 'Services | SynoTech Vision' },
    { pageKey: 'portfolio', title: 'Portfolio | SynoTech Vision' },
    { pageKey: 'contact', title: 'Contact Us | SynoTech Vision' },
  ];

  for (const seo of seoPages) {
    await prisma.seoSettings.upsert({
      where: { pageKey: seo.pageKey },
      update: {},
      create: seo,
    });
  }

  const services = [
    {
      title: 'Enterprise Database Migration',
      slug: 'enterprise-database-migration',
      description:
        'Seamless SQL database migrations with zero data loss, proven with Qatar Rail.',
      icon: '🗄️',
      features: ['SQL Database Migration', 'Data Validation', 'Enterprise Data Management'],
      featured: true,
      sortOrder: 1,
    },
    {
      title: 'Corporate Website & Admin Portal',
      slug: 'corporate-website-admin-portal',
      description: 'Full-stack corporate solutions as delivered for Al Rai Pharma.',
      icon: '🌐',
      features: ['Corporate Website', 'Admin Dashboard', 'Business Email Solutions'],
      featured: true,
      sortOrder: 2,
    },
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service,
    });
  }

  console.log('Seed completed. Default admin: admin@synotechvision.com / Admin@123456');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
