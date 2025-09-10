import React from 'react';
import NewsCard from './NewsCard';

const LatestNews = () => {
    const newsData = [
        {
            title: "How to kill roaches around the home fast",
            text: "Rodent Control",
            date: "JUN 2024",
            image: "https://pestraid.strongholdthemes.com/demos/demo1/wp-content/uploads/2021/03/Depositphotos_91413196_ds.jpg", // Replace with actual image URL
            description: "This article provides tips on how to kill roaches effectively.",
            link: "/roaches",
        },
        {
            title: "Effective Strategies for Bed Bug Extermination",
            text: "Rodent Control",
            date: "JUN 2024",
            image: "https://mhkit.rometheme.pro/battlebugs/wp-content/uploads/sites/6/2022/06/cropped-image-of-pest-control-worker-spraying-pest-2021-08-29-22-35-48-YLQLPRD.jpg", // Replace with actual image URL
            description: "Learn about effective strategies to exterminate bed bugs.",
            link: "/bed-bugs",
        },
        {
            title: "Top Tips for Preventing Pests in Your Home",
            text: "Rodent Control",
            date: "JUN 2024",
            image: "https://mhkit.rometheme.pro/battlebugs/wp-content/uploads/sites/6/2022/06/cropped-view-of-exterminator-holding-spray-can-nea-2022-06-16-13-42-04-TX87H7X.jpg", // Replace with actual image URL
            description: "Discover top tips for preventing pests in your home.",
            link: "/pest-prevention", // Replace with the actual link to the article
        },
    ];

    return (
        <div className="container mx-auto px-4 py-16">
            <div className='flex gap-32 items-center py-8  '>
                <div className='w-1/2'>
                    <p className='uppercase p-3 font-semibold bg-[var(--primary)] text-[var(--primary-text)]  text-sm rounded-3xl   inline'>Stay Informed</p>
                    <h1 className="text-5xl font-extrabold pt-3 text-black">Latest News</h1>
                </div>
                <div className='w-1/2'>
                <p className='text-[var(--primary)]'> Check out our latest news whether your project is large or small, residential or commercial we can deliver a quality project in a timely manner. But nothing the copy said could convince her and so it didn’t take long until.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {newsData.map((news, index) => (
                    <NewsCard
                        key={index}
                        title={news.title}
                        text={news.text}
                        date={news.date}
                        image={news.image}
                        description={news.description}
                        link={news.link}
                    />
                ))}
            </div>
        </div>
    );
};

export default LatestNews;
