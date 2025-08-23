/* eslint-disable @typescript-eslint/no-explicit-any */

import { prisma } from "./prisma";

async function main() {
  console.log("🌱 بدء تهيئة قاعدة البيانات...");

  // 1. إنشاء المستخدمين
  console.log("👥 إنشاء المستخدمين...");
  const users = await Promise.all([
    prisma.user.create({
      data: {
        name: "أحمد محمد",
        phoneNumber: "01123232322",
        password:
          "$2b$10$8K1p/a0dclxMKf2zZvd3.uN5QhOF5/KJzZrK7zNgXbNhQJrF0WEfW", // 123456
        role: "ADMIN",
      },
    }),
    prisma.user.create({
      data: {
        name: "محمد علي",
        phoneNumber: "010121221211",
        password:
          "$2b$10$8K1p/a0dclxMKf2zZvd3.uN5QhOF5/KJzZrK7zNgXbNhQJrF0WEfW", // 123456
        role: "USER",
      },
    }),
    prisma.user.create({
      data: {
        name: "فاطمة أحمد",
        phoneNumber: "01232323232",
        password:
          "$2b$10$8K1p/a0dclxMKf2zZvd3.uN5QhOF5/KJzZrK7zNgXbNhQJrF0WEfW", // 123456
        role: "USER",
      },
    }),
  ]);

  // 2. إنشاء العلامات التجارية
  console.log("🏷️ إنشاء العلامات التجارية...");
  const brandsData = await Promise.all([
    prisma.brand.create({
      data: {
        name: "أسمنت طرة",
        slug: "tora-cement",
        logo: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=100&h=100&fit=crop",
        banner:
          "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
      },
    }),
    prisma.brand.create({
      data: {
        name: "أسمنت السويس",
        slug: "suez-cement",
        logo: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=100&h=100&fit=crop",
        banner:
          "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      },
    }),
    prisma.brand.create({
      data: {
        name: "الأهرام للطوب",
        slug: "ahram-bricks",
        logo: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=100&h=100&fit=crop",
        banner:
          "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2029&q=80",
      },
    }),
    prisma.brand.create({
      data: {
        name: "العز للحديد",
        slug: "al-ezz-steel",
        logo: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=100&h=100&fit=crop",
        banner:
          "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2029&q=80",
      },
    }),
    prisma.brand.create({
      data: {
        name: "سيكا مصر",
        slug: "sika-egypt",
        logo: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=100&h=100&fit=crop",
        banner:
          "https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2029&q=80",
      },
    }),
  ]);

  // تحويل البيانات لـ JSON قابل للاستخدام
  const brands = JSON.parse(JSON.stringify(brandsData));

  // 3. إنشاء التصنيفات الرئيسية مع الفئات الفرعية والخصائص
  console.log("📂 إنشاء التصنيفات والفئات الفرعية...");

  // تصنيف مواد البناء الأساسية
  const basicMaterialsCategoryData = await prisma.category.create({
    data: {
      name: "مواد البناء الأساسية",
      slug: "basic-construction-materials",
      image:
        "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=800&h=600&fit=crop",
      subcategories: {
        create: [
          {
            name: "منتجات الطوب",
            slug: "brick-products",
            image:
              "https://images.unsplash.com/photo-1459767129954-1b1c1f9b9ace?w=600&h=400&fit=crop",
          },
          {
            name: "أسمنت",
            slug: "cement",
            image:
              "https://images.unsplash.com/photo-1460574283810-2aab119d8511?w=600&h=400&fit=crop",
          },
          {
            name: "لاصق سيراميك",
            slug: "ceramic-adhesive",
            image:
              "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=600&h=400&fit=crop",
          },
        ],
      },
      attributes: {
        create: [
          {
            name: "اللون",
            slug: "color",
            type: "SELECT",
            options: {
              create: [
                { value: "red", displayName: "أحمر" },
                { value: "blue", displayName: "أزرق" },
                { value: "green", displayName: "أخضر" },
                { value: "white", displayName: "أبيض" },
                { value: "brown", displayName: "بني" },
                { value: "black", displayName: "أسود" },
                { value: "gray", displayName: "رمادي" },
              ],
            },
          },
          {
            name: "التغليف",
            slug: "packaging",
            type: "SELECT",
            options: {
              create: [
                { value: "bag", displayName: "كيس" },
                { value: "bucket", displayName: "دلو" },
                { value: "box", displayName: "صندوق" },
                { value: "sack", displayName: "جوال" },
              ],
            },
          },
          {
            name: "الوزن",
            slug: "weight",
            type: "SELECT",
            options: {
              create: [
                { value: "25kg", displayName: "25 كيلو" },
                { value: "50kg", displayName: "50 كيلو" },
                { value: "5kg", displayName: "5 كيلو" },
                { value: "10kg", displayName: "10 كيلو" },
              ],
            },
          },
          {
            name: "الأبعاد",
            slug: "dimensions",
            type: "SELECT",
            options: {
              create: [
                { value: "25x12x6", displayName: "25×12×6 سم" },
                { value: "20x10x5", displayName: "20×10×5 سم" },
                { value: "30x15x7", displayName: "30×15×7 سم" },
              ],
            },
          },
        ],
      },
    },
    include: {
      subcategories: true,
      attributes: {
        include: {
          options: true,
        },
      },
    },
  });

  const basicMaterialsCategory = JSON.parse(
    JSON.stringify(basicMaterialsCategoryData)
  );

  // تصنيف الأدوات الكهربائية
  const electricalCategoryData = await prisma.category.create({
    data: {
      name: "أدوات ومعدات كهربائية",
      slug: "electrical-tools-equipment",
      image:
        "https://images.unsplash.com/photo-1488972685288-c3fd157d7c7a?w=800&h=600&fit=crop",
      subcategories: {
        create: [
          {
            name: "مثاقب كهربائية",
            slug: "electric-drills",
            image:
              "https://images.unsplash.com/photo-1494891848038-7bd202a2afeb?w=600&h=400&fit=crop",
          },
          {
            name: "منشار كهربائي",
            slug: "electric-saws",
            image:
              "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&h=400&fit=crop",
          },
        ],
      },
      attributes: {
        create: [
          {
            name: "الجهد الكهربائي",
            slug: "voltage",
            type: "SELECT",
            options: {
              create: [
                { value: "220v", displayName: "220 فولت" },
                { value: "380v", displayName: "380 فولت" },
              ],
            },
          },
          {
            name: "القوة",
            slug: "power",
            type: "SELECT",
            options: {
              create: [
                { value: "500w", displayName: "500 وات" },
                { value: "750w", displayName: "750 وات" },
                { value: "1000w", displayName: "1000 وات" },
                { value: "1500w", displayName: "1500 وات" },
              ],
            },
          },
        ],
      },
    },
    include: {
      subcategories: true,
      attributes: {
        include: {
          options: true,
        },
      },
    },
  });

  const electricalCategory = JSON.parse(JSON.stringify(electricalCategoryData));

  // تصنيف الحديد والمعادن
  const ironMetalsCategoryData = await prisma.category.create({
    data: {
      name: "الحديد والمعادن",
      slug: "iron-metals",
      image:
        "https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=800&h=600&fit=crop",
      subcategories: {
        create: [
          {
            name: "حديد التسليح",
            slug: "reinforcement-steel",
            image:
              "https://images.unsplash.com/photo-1517022812141-23620dba5c23?w=600&h=400&fit=crop",
          },
          {
            name: "أسلاك حديدية",
            slug: "steel-wires",
            image:
              "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop",
          },
        ],
      },
      attributes: {
        create: [
          {
            name: "القطر",
            slug: "diameter",
            type: "SELECT",
            options: {
              create: [
                { value: "8mm", displayName: "8 مم" },
                { value: "10mm", displayName: "10 مم" },
                { value: "12mm", displayName: "12 مم" },
                { value: "16mm", displayName: "16 مم" },
                { value: "20mm", displayName: "20 مم" },
                { value: "25mm", displayName: "25 مم" },
              ],
            },
          },
          {
            name: "الطول",
            slug: "length",
            type: "SELECT",
            options: {
              create: [
                { value: "6m", displayName: "6 متر" },
                { value: "12m", displayName: "12 متر" },
              ],
            },
          },
        ],
      },
    },
    include: {
      subcategories: true,
      attributes: {
        include: {
          options: true,
        },
      },
    },
  });

  const ironMetalsCategory = JSON.parse(JSON.stringify(ironMetalsCategoryData));

  // 4. إنشاء منتجات الأسمنت
  console.log("🏗️ إنشاء منتجات الأسمنت...");
  const cementSubcategory = basicMaterialsCategory.subcategories.find(
    (sub: any) => sub.slug === "cement"
  );
  const cementProducts = [];

  for (let i = 1; i <= 20; i++) {
    const brandIndex = (i - 1) % 2;
    const weightIndex = (i - 1) % 2;
    const weights = [25, 50];

    const product = await prisma.product.create({
      data: {
        name: `أسمنت ${brands[brandIndex].name} ${weights[weightIndex]} كيلو`,
        slug: `cement-${brands[brandIndex].slug}-${weights[weightIndex]}kg-${i}`,
        description: "أسمنت عالي الجودة مناسب لجميع أعمال البناء والإنشاءات",
        shortDesc: `أسمنت عالي الجودة ${weights[weightIndex]} كيلو`,
        price: weights[weightIndex] === 25 ? 180 + i * 5 : 350 + i * 5,
        sku: `CEM-${String(i).padStart(3, "0")}`,
        stock: Math.floor(Math.random() * 1000) + 50,
        images: [
          "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=600&h=400&fit=crop",
        ],
        subcategoryId: cementSubcategory!.id,
        brandId: brands[brandIndex].id,
      },
    });
    cementProducts.push(product);
  }

  // 5. إنشاء منتجات الطوب
  console.log("🧱 إنشاء منتجات الطوب...");
  const brickSubcategory = basicMaterialsCategory.subcategories.find(
    (sub: any) => sub.slug === "brick-products"
  );
  const brickProducts = [];

  for (let i = 1; i <= 15; i++) {
    const colors = ["red", "white", "brown"];
    const colorNames = ["أحمر", "أبيض", "بني"];
    const colorIndex = (i - 1) % colors.length;

    const product = await prisma.product.create({
      data: {
        name: `طوب ${colorNames[colorIndex]} أول`,
        slug: `brick-${colors[colorIndex]}-first-${i}`,
        description: "طوب عالي الجودة مناسب للبناء، يتميز بالمقاومة والمتانة",
        shortDesc: `طوب ${colorNames[colorIndex]} عالي الجودة`,
        price: 1.5 + i * 0.1,
        sku: `BRC-${String(i).padStart(3, "0")}`,
        stock: Math.floor(Math.random() * 5000) + 1000,
        images: [
          "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop",
        ],
        subcategoryId: brickSubcategory!.id,
        brandId: brands[2].id, // الأهرام للطوب
      },
    });
    brickProducts.push(product);
  }

  // 6. إنشاء منتجات المثاقب الكهربائية
  console.log("🔨 إنشاء منتجات المثاقب الكهربائية...");
  const drillSubcategory = electricalCategory.subcategories.find(
    (sub: any) => sub.slug === "electric-drills"
  );
  const drillProducts = [];

  for (let i = 1; i <= 10; i++) {
    const powers = [500, 750, 1000, 1500];
    const powerIndex = (i - 1) % powers.length;

    const product = await prisma.product.create({
      data: {
        name: `مثقاب كهربائي ${powers[powerIndex]} وات`,
        slug: `electric-drill-${powers[powerIndex]}w-${i}`,
        description: "مثقاب كهربائي قوي ومتين، مناسب لجميع أعمال الثقب",
        shortDesc: `مثقاب كهربائي ${powers[powerIndex]} وات`,
        price: powers[powerIndex] * 0.8 + i * 10,
        sku: `DRL-${String(i).padStart(3, "0")}`,
        stock: Math.floor(Math.random() * 50) + 10,
        images: [
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=400&fit=crop",
        ],
        subcategoryId: drillSubcategory!.id,
        brandId: brands[4].id, // سيكا مصر
      },
    });
    drillProducts.push(product);
  }

  // 7. إنشاء منتجات حديد التسليح
  console.log("🔩 إنشاء منتجات حديد التسليح...");
  const steelSubcategory = ironMetalsCategory.subcategories.find(
    (sub: any) => sub.slug === "reinforcement-steel"
  );
  const steelProducts = [];

  for (let i = 1; i <= 12; i++) {
    const diameters = [8, 10, 12, 16, 20, 25];
    const lengths = [6, 12];
    const diameterIndex = (i - 1) % diameters.length;
    const lengthIndex = (i - 1) % lengths.length;

    const product = await prisma.product.create({
      data: {
        name: `حديد تسليح قطر ${diameters[diameterIndex]} مم طول ${lengths[lengthIndex]} متر`,
        slug: `reinforcement-steel-${diameters[diameterIndex]}mm-${lengths[lengthIndex]}m-${i}`,
        description: "حديد تسليح عالي الجودة مطابق للمواصفات القياسية",
        shortDesc: `حديد تسليح قطر ${diameters[diameterIndex]} مم`,
        price: diameters[diameterIndex] * lengths[lengthIndex] * 2 + i * 2,
        sku: `STL-${String(i).padStart(3, "0")}`,
        stock: Math.floor(Math.random() * 500) + 100,
        images: [
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
          "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
        ],
        subcategoryId: steelSubcategory!.id,
        brandId: brands[3].id, // العز للحديد
      },
    });
    steelProducts.push(product);
  }

  // 8. إنشاء ProductAttributes للأسمنت
  console.log("🏷️ إنشاء خصائص منتجات الأسمنت...");
  const colorAttribute = basicMaterialsCategory.attributes.find(
    (attr: any) => attr.slug === "color"
  );
  const packagingAttribute = basicMaterialsCategory.attributes.find(
    (attr: any) => attr.slug === "packaging"
  );
  const weightAttribute = basicMaterialsCategory.attributes.find(
    (attr: any) => attr.slug === "weight"
  );

  for (let i = 0; i < cementProducts.length; i++) {
    const product = cementProducts[i];
    const colors = ["gray", "white"];
    const packagings = ["bag", "sack"];
    const weights = ["25kg", "50kg"];

    await prisma.productAttribute.createMany({
      data: [
        {
          productId: product.id,
          attributeId: colorAttribute!.id,
          value: colors[i % 2],
        },
        {
          productId: product.id,
          attributeId: packagingAttribute!.id,
          value: packagings[i % 2],
        },
        {
          productId: product.id,
          attributeId: weightAttribute!.id,
          value: weights[i % 2],
        },
      ],
    });
  }

  // 9. إنشاء ProductAttributes للطوب
  console.log("🧱 إنشاء خصائص منتجات الطوب...");
  const dimensionsAttribute = basicMaterialsCategory.attributes.find(
    (attr: any) => attr.slug === "dimensions"
  );

  for (let i = 0; i < brickProducts.length; i++) {
    const product = brickProducts[i];
    const colors = ["red", "white", "brown"];
    const dimensions = ["25x12x6", "20x10x5", "30x15x7"];

    await prisma.productAttribute.createMany({
      data: [
        {
          productId: product.id,
          attributeId: colorAttribute!.id,
          value: colors[i % 3],
        },
        {
          productId: product.id,
          attributeId: packagingAttribute!.id,
          value: "box",
        },
        {
          productId: product.id,
          attributeId: dimensionsAttribute!.id,
          value: dimensions[i % 3],
        },
      ],
    });
  }

  // 10. إنشاء ProductAttributes للمثاقب
  console.log("🔨 إنشاء خصائص منتجات المثاقب...");
  const voltageAttribute = electricalCategory.attributes.find(
    (attr: any) => attr.slug === "voltage"
  );
  const powerAttribute = electricalCategory.attributes.find(
    (attr: any) => attr.slug === "power"
  );

  for (let i = 0; i < drillProducts.length; i++) {
    const product = drillProducts[i];
    const voltages = ["220v", "380v"];
    const powers = ["500w", "750w", "1000w", "1500w"];

    await prisma.productAttribute.createMany({
      data: [
        {
          productId: product.id,
          attributeId: voltageAttribute!.id,
          value: voltages[i % 2],
        },
        {
          productId: product.id,
          attributeId: powerAttribute!.id,
          value: powers[i % 4],
        },
      ],
    });
  }

  // 11. إنشاء ProductAttributes لحديد التسليح
  console.log("🔩 إنشاء خصائص منتجات حديد التسليح...");
  const diameterAttribute = ironMetalsCategory.attributes.find(
    (attr: any) => attr.slug === "diameter"
  );
  const lengthAttribute = ironMetalsCategory.attributes.find(
    (attr: any) => attr.slug === "length"
  );

  for (let i = 0; i < steelProducts.length; i++) {
    const product = steelProducts[i];
    const diameters = ["8mm", "10mm", "12mm", "16mm", "20mm", "25mm"];
    const lengths = ["6m", "12m"];

    await prisma.productAttribute.createMany({
      data: [
        {
          productId: product.id,
          attributeId: diameterAttribute!.id,
          value: diameters[i % 6],
        },
        {
          productId: product.id,
          attributeId: lengthAttribute!.id,
          value: lengths[i % 2],
        },
      ],
    });
  }

  // 12. إنشاء SubCategoryAttributeOptions
  console.log("🔗 ربط الفئات الفرعية بخيارات التصفية...");

  // ربط فئة الأسمنت بخيارات التصفية
  const cementColorOptions = colorAttribute!.options.filter((opt: any) =>
    ["gray", "white"].includes(opt.value)
  );
  const cementPackagingOptions = packagingAttribute!.options.filter(
    (opt: any) => ["bag", "sack"].includes(opt.value)
  );
  const cementWeightOptions = weightAttribute!.options;

  const cementSubCategoryOptions = [
    ...cementColorOptions.map((opt: any) => ({
      subcategoryId: cementSubcategory!.id,
      optionId: opt.id,
    })),
    ...cementPackagingOptions.map((opt: any) => ({
      subcategoryId: cementSubcategory!.id,
      optionId: opt.id,
    })),
    ...cementWeightOptions.map((opt: any) => ({
      subcategoryId: cementSubcategory!.id,
      optionId: opt.id,
    })),
  ];

  await prisma.subCategoryAttributeOption.createMany({
    data: cementSubCategoryOptions,
  });

  // ربط فئة الطوب بخيارات التصفية
  const brickColorOptions = colorAttribute!.options.filter((opt: any) =>
    ["red", "white", "brown"].includes(opt.value)
  );
  const brickDimensionsOptions = dimensionsAttribute!.options;
  const brickPackagingOptions = packagingAttribute!.options.filter(
    (opt: any) => opt.value === "box"
  );

  const brickSubCategoryOptions = [
    ...brickColorOptions.map((opt: any) => ({
      subcategoryId: brickSubcategory!.id,
      optionId: opt.id,
    })),
    ...brickDimensionsOptions.map((opt: any) => ({
      subcategoryId: brickSubcategory!.id,
      optionId: opt.id,
    })),
    ...brickPackagingOptions.map((opt: any) => ({
      subcategoryId: brickSubcategory!.id,
      optionId: opt.id,
    })),
  ];

  await prisma.subCategoryAttributeOption.createMany({
    data: brickSubCategoryOptions,
  });

  // ربط فئة المثاقب بخيارات التصفية
  const drillVoltageOptions = voltageAttribute!.options;
  const drillPowerOptions = powerAttribute!.options;

  const drillSubCategoryOptions = [
    ...drillVoltageOptions.map((opt: any) => ({
      subcategoryId: drillSubcategory!.id,
      optionId: opt.id,
    })),
    ...drillPowerOptions.map((opt: any) => ({
      subcategoryId: drillSubcategory!.id,
      optionId: opt.id,
    })),
  ];

  await prisma.subCategoryAttributeOption.createMany({
    data: drillSubCategoryOptions,
  });

  // ربط فئة حديد التسليح بخيارات التصفية
  const steelDiameterOptions = diameterAttribute!.options;
  const steelLengthOptions = lengthAttribute!.options;

  const steelSubCategoryOptions = [
    ...steelDiameterOptions.map((opt: any) => ({
      subcategoryId: steelSubcategory!.id,
      optionId: opt.id,
    })),
    ...steelLengthOptions.map((opt: any) => ({
      subcategoryId: steelSubcategory!.id,
      optionId: opt.id,
    })),
  ];

  await prisma.subCategoryAttributeOption.createMany({
    data: steelSubCategoryOptions,
  });

  console.log("✅ تم تهيئة قاعدة البيانات بنجاح!");
  console.log(`📊 تم إنشاء:`);
  console.log(`   - ${users.length} مستخدمين`);
  console.log(`   - ${brands.length} علامات تجارية`);
  console.log(`   - 3 تصنيفات رئيسية`);
  console.log(`   - 5 فئات فرعية`);
  console.log(
    `   - ${
      cementProducts.length +
      brickProducts.length +
      drillProducts.length +
      steelProducts.length
    } منتجات`
  );
}

main()
  .then(() => {
    console.log("🎉 تم الانتهاء من تهيئة البيانات بنجاح");
  })
  .catch((e) => {
    console.error("❌ خطأ في تهيئة البيانات:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
