
const styles = [
    {
        name: "Vintage",
        slug: "vintage",
        description: "Timeless inspiration, nostalgic details and old-world character."
    },
    {
        name: "Retro",
        slug: "retro",
        description: "A playful return to expressive shapes and nostalgic design."
    },
    {
        name: "Comic",
        slug: "comic",
        description: "Unexpected forms, playful proportions and expressive ideas."
    },
    {
        name: "Futuristic",
        slug: "futuristic",
        description: "Experimental silhouettes and imaginative design for tomorrow."
    }
];

const categoryNames = [
    ["Chairs", "chairs"],
    ["Tables", "tables"],
    ["Floor Cushions", "floor-cushions"],
    ["Couches", "couches"],
    ["Mirrors", "mirrors"],
    ["Side Tables", "side-tables"],
    ["Study Tables", "study-tables"],
    ["Divans", "divans"],
    ["Dressing Tables", "dressing-tables"],
    ["Wardrobes", "wardrobes"],
    ["Dining", "dining"],
    ["Wall Partitions", "wall-partitions"],
    ["Jhoolas", "jhoolas"],
    ["Dustbins", "dustbins"],
    ["Shoe Racks", "shoe-racks"],
    ["Storage Racks", "storage-racks"],
    ["Storage Units", "storage-units"],
    ["Bookshelves", "bookshelves"],
    ["Single Beds", "single-beds"]
];

const catalogue = categoryNames.map(([name, slug]) => ({
    name,
    slug,
    image: `images/${slug}.jpg`,
    description: `Explore our ${name.toLowerCase()} collection.`,
    products: styles.map(style => ({
        name: `${style.name} ${name.replace(/s$/, "")}`,
        category: name,
        categorySlug: slug,
        style: style.name,
        styleSlug: style.slug,
        image: `images/${style.slug}-${slug}.jpg`,
        description: getProductDescription(style.slug, slug)
    }))
}));

function getProductDescription(style, category) {

    const descriptions = {
        vintage:
            "Inspired by timeless furniture traditions, this design brings nostalgic charm and distinctive character into your space. A familiar feeling with an individual personality.",

        retro:
            "A playful interpretation of nostalgic design. This piece explores expressive forms, memorable details and a fresh take on familiar furniture.",

        comic:
            "Designed to challenge expectations, this piece explores unusual shapes and playful proportions. It brings imagination and personality into everyday spaces.",

        futuristic:
            "An exploration of unconventional forms and forward-thinking design. This piece imagines furniture beyond familiar shapes and traditional expectations."
    };

    return descriptions[style] ||
        `Discover a distinctive ${category.replaceAll("-", " ")} design by The Comicals.`;
}
