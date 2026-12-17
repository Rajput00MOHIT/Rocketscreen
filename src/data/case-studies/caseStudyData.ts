import checkHeroImg from '@/assets/checkeup/check hero.png';
import aboutCheckedUpImg from '@/assets/checkeup/about checked up.png';
import checkedUpResultsImg from '@/assets/checkeup/the result.png';
import {
  CASE_STUDY_SLUGS,
  type CaseStudyConfig,
  type CaseStudySlug,
} from './types';

export const CASE_STUDIES_MAP: Record<CaseStudySlug, CaseStudyConfig> = {
  checkedup: {
    slug: 'checkedup',
    companyName: 'CheckedUp',
    industry: 'IT Services',
    companySize: '50+ employees',
    mainFocus:
      'Salesforce sales dashboards, real-time sales visibility, and employee recognition.',
    integrationsUsed: ['Salesforce'],
    hero: {
      badge: 'CheckedUp',
      title: 'CheckedUp Boosts Salesforce Sales',
      titleLines: ['CheckedUp Boosts', 'Salesforce Sales'],
      subtitle:
        'RocketScreens displays live sales wins and Salesforce reports on office TV screens.',
      localImage: checkHeroImg,
      dashboardVariant: 'salesforce',
      image: {
        src: 'https://www.rocketscreens.com/hubfs/Rocketscreens_2024/Images/Sub_pages/checkedup%20screen.jpg',
        alt: 'CheckedUp office display showing Salesforce sales performance and live sales wins on RocketScreens',
      },
    },
    overview: {
      heading: 'About CheckedUp',
      summary:
        'CheckedUp supplies tools and devices at no cost to over 30,000 healthcare professionals to educate patients and provide engaging content. They engage and educate patients and caregivers before, during, and after appointments, empowering more meaningful conversations that lead to decisions made with clarity and confidence.',
      localImage: aboutCheckedUpImg,
      illustrationVariant: 'healthcare',
      image: {
        src: 'https://www.rocketscreens.com/hubfs/Rocketscreens_2024/Images/Sub_pages/trendy%20office.png',
        alt: 'CheckedUp healthcare patient education digital displays',
      },
    },
    challengeSolution: {
      heading: 'Turn Scattered Information Into One Clear View',
      headingLines: ['Turn Scattered Information Into One', 'Clear View'],
      problemTitle: 'Problem',
      problemDescription:
        'CheckedUp aimed to boost workplace engagement, improve sales visibility, and celebrate employee achievements in real time.',
      solutionTitle: 'Solution',
      solutionDescription:
        'RocketScreens connected live Salesforce dashboards to digital displays, showcasing sales performance and celebrating employee achievements.',
      variantKey: 'checkedup',
    },
    challenge: {
      heading: 'Challenge: Boost Sales Performance by Broadcasting Dashboards and Employee Wins',
      paragraphs: [
        'Having a hybrid work environment, CheckedUp struggled to find the best way to recognize employee performance. Old school methods like hitting a gong or giving out plaques simply did not fit the bill for this modern tech company.',
        "CheckedUp's Chief Revenue Officer, Jim Decker, knew he needed to make it easier for people to see the real-time data that is already in Salesforce. He needed an easy way to display Salesforce dashboards on the TV screens hung around the office and on offsite devices.",
      ],
      quote: {
        quote:
          'We have a lot of dashboards. That’s really what’s determining the good things that are happening with regards to salespeople. And yet [the average salesperson or sales development rep doesn’t] look at those dashboards… so a lot of good things are happening, and I don’t know that everybody understands it or sees it or gets enthused by it.',
        author: 'Jim Decker',
        role: 'Chief Revenue Officer, CheckedUp',
      },
    },
    solution: {
      heading: 'The Search for a Display Solution: Enter RocketScreens',
      paragraphs: [
        'Jim considered several solutions: casting-dependent displays, hard-wired displays, and smart-TV displays. None were easy to implement and manage.',
        'Then Jim found RocketScreens. With constant screen refreshes, easy to follow instructional videos, and a proactive support team, RocketScreens provided CheckedUp with the ultimate solution.',
      ],
      quote: {
        quote:
          'In a couple of minutes, the functionality that I wanted, the screen that I wanted to display and how I wanted to display it was up on a screen in the office. The fact that it’s easy to do things you want to do makes you more likely to use [RocketScreens].',
        author: 'Jim Decker',
        role: 'Chief Revenue Officer, CheckedUp',
      },
    },
    results: {
      heading: 'The Results',
      description:
        'With real-time sales visibility and achievement recognition, CheckedUp created a more connected and engaging workplace. Employees could track progress, celebrate milestones, and stay motivated through transparent performance updates.',
      concludingStatement: 'Creating a More Motivated Team',
      localImage: checkedUpResultsImg,
      illustrationAlt:
        'CheckedUp sales visibility and employee recognition results illustration',
      variantKey: 'checkedup',
      paragraphs: [
        'By using RocketScreens, CheckedUp has streamlined the task of sharing company updates with all employees. Displaying sales performance through RocketScreens has created a new avenue of positive reinforcement, boosting morale and introducing friendly competition amongst the members of the sales team. Their sales metrics have risen accordingly.',
        'They are also collecting more testimonials than ever from their customer success team, posting those testimonials in the office and attributing them to the customer success rep who earned them. Remote team members also display RocketScreens on their home screens when not using them for demos.',
      ],
      quotes: [
        {
          quote:
            'It’s really simple for our marketing department to just post everything that’s going on in the company. And it really has taken the office culture to another level.',
          author: 'Jim Decker',
          role: 'Chief Revenue Officer, CheckedUp',
        },
        {
          quote:
            "It's definitely increased the average performance per SDR rep. I can’t really attribute it to anything else [other than RocketScreens] because it’s pretty much business as usual.",
          author: 'Jim Decker',
          role: 'Chief Revenue Officer, CheckedUp',
        },
      ],
      closingHeading: 'Communication Is Everything',
      closingParagraph:
        "CheckedUp's goal of creating simple, easy communication across their team fell directly in line with RocketScreens CEO Scott Preszler's vision: SIMPLE. POWERFUL. SCREENS. With a problem-solving mindset, RocketScreens provides displays that target the right audience with the right message.",
    },
    cta: {
      heading: 'Ready to transform your office culture?',
      buttonLabel: 'Start Free Trial',
      buttonHref: '/free-trial',
    },
    seo: {
      title: 'CheckedUp Motivates Sales Force and Enlivens Company Culture | RocketScreens',
      description:
        'Using RocketScreens, a Chief Revenue Officer displays Salesforce reports on TV screens around the office and recognizes top sales performers in real time.',
    },
    legacyPath: '/checkedup',
  },

  dumbfriendsleague: {
    slug: 'dumbfriendsleague',
    companyName: 'Dumb Friends League',
    industry: 'Non-profit Organization',
    companySize: '200+ employees',
    mainFocus:
      'Animal adoption information, real-time kennel updates, and SQL Server reporting.',
    integrationsUsed: ['SQL Server Reporting'],
    hero: {
      badge: 'Dumb Friends League',
      title: 'Dumb Friends League Promotes Animal Adoptions',
      titleLines: ['Dumb Friends League', 'Promotes Animal Adoptions'],
      subtitle:
        'RocketScreens displays real-time kennel updates, adoptable pets, and SQL Server reports on shelter TVs.',
      dashboardVariant: 'adoption',
      image: {
        src: 'https://www.rocketscreens.com/hs-fs/hubfs/Rocketscreens_2024/Images/Sub_pages/Smart%20TV%20mounted%20on%20the%20white%20wall_TV-LAM%20lobby%20%26%20SLV-big%20dog.png?width=2000&height=1333&name=Smart%20TV%20mounted%20on%20the%20white%20wall_TV-LAM%20lobby%20%26%20SLV-big%20dog.png',
        alt: 'Smart TV mounted on wall at Dumb Friends League displaying animal adoption information',
      },
    },
    overview: {
      heading: 'About Dumb Friends League',
      summary:
        'Caring for more than 21,000 homeless pets and horses each year, Dumb Friends League works toward ending pet homelessness and animal suffering. With multiple shelters, a rehabilitation center, and comprehensive services for pets, Dumb Friends League strives to create the best outcomes for all animals.',
      illustrationVariant: 'animal-shelter',
      image: {
        src: '',
        alt: 'Dumb Friends League shelter adoption and kennel digital signage illustration',
      },
    },
    challengeSolution: {
      heading: 'Turn Scattered Information Into One Clear View',
      headingLines: ['Turn Scattered Information Into One', 'Clear View'],
      problemTitle: 'Problem',
      problemDescription:
        'Dumb Friends League needed a more flexible display system for real-time kennel updates, animal adoption information, and SQL Server reporting.',
      solutionTitle: 'Solution',
      solutionDescription:
        'RocketScreens brought animal adoption information, real-time kennel updates, and SQL Server reporting together on shelter digital displays.',
      variantKey: 'dumbfriendsleague',
    },
    challenge: {
      heading: 'Challenge: Find a Digital Display Solution Capable of Evolving with Changing Demands',
      paragraphs: [
        'Having already implemented digital signage, Dumb Friends League understood the importance of displaying information for its employees and customers. Employees rely on timely information from digital displays to prevent the spread of diseases among animals. Customer-facing screens aim to increase adoption rates by featuring specials, showcasing adoptable animals, and sharing real-time updates on recently adopted animals.',
        'However, Jim Powers, Database Administrator, knew their previous digital signage solution could not meet the organization’s growing needs. With the need for an integration to display SQL Server reports, Jim needed a different software capable of displaying the right information.',
      ],
    },
    solution: {
      heading: "RocketScreens' Collaborative Efforts Create the Perfect Solution",
      paragraphs: [
        'Jim shopped around in hopes of finding a solution with the SQL Server reporting integration he needed. With a little help from both sides, Jim and RocketScreens worked together to meet Dumb Friends League’s integration needs.',
      ],
      quote: {
        quote:
          "RocketScreens was the only one who said, 'It's on our roadmap and if you want to [work with] us, we'll move it to the front of development.' We haven't had issues that we haven't been able to resolve relatively quickly.",
        author: 'Jim Powers',
        role: 'Database Administrator, Dumb Friends League',
      },
    },
    results: {
      heading: 'The Results',
      description:
        'With real-time kennel information updates and adoption reporting, Dumb Friends League streamlined daily employee duties, reduced cross-contamination risks, and made the animal adoption process smoother and more cost-effective.',
      concludingStatement: 'Streamlining Shelter Operations and Adoptions',
      illustrationAlt:
        'Dumb Friends League animal adoption visibility and kennel updates illustration',
      variantKey: 'dumbfriendsleague',
      paragraphs: [
        'RocketScreens’ collaborative mindset helped Dumb Friends League make the dynamic changes they needed for smoother functionality. With real-time kennel information updates, RocketScreens streamlines day-to-day employee duties and lowers cross-contamination and infection risks for animals and employees.',
        'Displays targeted at customers make the adoption process smoother and lower the organization’s costs when it comes to marketing available animals. Displaying real-time adoption reports with adopted and available animals, as well as highlighting longer-stay animals, ensures no adoptee gets left behind.',
      ],
      quotes: [
        {
          quote:
            'Someone can walk up to the display and know exactly what kennels are open, which ones are occupied, a list of the animals in the room, and personal protection equipment required to enter.',
          author: 'Jim Powers',
          role: 'Database Administrator, Dumb Friends League',
        },
        {
          quote:
            'Somebody can sit down at the computer with a few mouse clicks, quickly change the information and RocketScreens updates it immediately on the display.',
          author: 'Jim Powers',
          role: 'Database Administrator, Dumb Friends League',
        },
      ],
      closingHeading: 'A User-First Mindset',
      closingParagraph:
        'RocketScreens aims to satisfy with simple, powerful screens. Each of our customers has a unique need for digital signage. That is why we offer a free 14-day trial with direct access to a dedicated Customer Success Manager.',
    },
    cta: {
      heading: 'Ready to get started?',
      buttonLabel: 'Start Free Trial',
      buttonHref: '/free-trial',
    },
    seo: {
      title: 'Dumb Friends League Promotes Animal Adoptions with RocketScreens Digital Signage',
      description:
        'By displaying real-time information to employees and customers, Dumb Friends League improves operations and customer experience.',
    },
    legacyPath: '/dumbfriendsleague',
  },

  tcwglobal: {
    slug: 'tcwglobal',
    companyName: 'TCWGlobal',
    industry: 'Contingent Workforce Services',
    companySize: '400+ employees',
    mainFocus:
      'Department-specific dashboards, HubSpot reports, Canva content, and internal communications.',
    integrationsUsed: ['HubSpot', 'Canva'],
    hero: {
      badge: 'TCWGlobal',
      title: 'TCWGlobal Transforms Internal Communications',
      titleLines: ['TCWGlobal Transforms', 'Internal Communications'],
      subtitle:
        'RocketScreens displays department-specific HubSpot reports, Canva graphics, and company updates on office TVs.',
      dashboardVariant: 'department-comms',
      image: {
        src: 'https://www.rocketscreens.com/hs-fs/hubfs/Rocketscreens_2024/Images/Sub_pages/Purple%20Creative%20Livestream%20YouTube%20Thumbnail-2.webp?width=1280&height=720&name=Purple%20Creative%20Livestream%20YouTube%20Thumbnail-2.webp',
        alt: 'TCWGlobal internal communications digital signage display with RocketScreens',
      },
    },
    overview: {
      heading: 'About TCWGlobal',
      summary:
        'TCWGlobal provides companies with all the needed services, benefits, and technology for easy workforce management. They take on payroll, staffing and placement, provide software management and support, and take the guesswork out of compliance while providing benefits, perks, and person-to-person customer service.',
      illustrationVariant: 'workforce',
      image: {
        src: '',
        alt: 'TCWGlobal corporate workforce and department digital displays illustration',
      },
    },
    challengeSolution: {
      heading: 'Turn Scattered Information Into One Clear View',
      headingLines: ['Turn Scattered Information Into One', 'Clear View'],
      problemTitle: 'Problem',
      problemDescription:
        'TCWGlobal needed an easier way to share weekly reports and company updates across departments without manually updating email slideshows.',
      solutionTitle: 'Solution',
      solutionDescription:
        'RocketScreens connected HubSpot reports, Canva content, and department folders so every team displays live, personalized updates.',
      variantKey: 'tcwglobal',
    },
    challenge: {
      heading: 'The Challenge: Consistently Share Company Reports in a Quick, Easy-to-View Manner',
      paragraphs: [
        "TCWGlobal's worldwide workforce made it difficult for Sales Operations Manager Sean Simkins to make sure employees were viewing weekly email reports. Sean even took the extra step of creating report slideshows to display on TV screens throughout the company building.",
        "Knowing emails were easy to miss and having to manually update slideshows, Sean and TCW's CEO knew they needed an easier, more straightforward solution.",
      ],
    },
    solution: {
      heading: 'Stumbling Upon the Solution, RocketScreens',
      paragraphs: [
        "Being heavily involved in day-to-day operations, TCW's CEO began his search and discovered RocketScreens. With his initial trial run in the sales department, Sean was hooked.",
        "RocketScreens became the solution, providing TCW with the digital signage and proactive support they needed. From HubSpot reports to Canva graphics, RocketScreens' app integrations made access to real-time information quick and easy across all of TCW's departments.",
      ],
      quote: {
        quote:
          "Everybody's been amazing from the very beginning to end, from displaying sales metrics in the sales room to marketing pieces across the departments.",
        author: 'Sean Simkins',
        role: 'Sales Operations Manager, TCWGlobal',
      },
    },
    results: {
      heading: 'The Results',
      description:
        'With department-specific folders and live HubSpot and Canva displays, each TCWGlobal team can remotely update its own screens, keeping sales, marketing, and company-wide communications aligned without manual slideshows.',
      concludingStatement: 'Personalized Communication Across Every Department',
      illustrationAlt:
        'TCWGlobal departmental performance visibility and HubSpot Canva screen illustration',
      variantKey: 'tcwglobal',
      paragraphs: [
        'With RocketScreens, each department can remotely access and update its folder within the software, making the process a team effort. It has become easier for TCW to have individualized displays and avoid any one department getting left behind.',
        'Looking ahead, Sean plans to incorporate the operations team metrics and add client win celebrations and gamification elements to motivate the sales team.',
      ],
      quotes: [
        {
          quote:
            'I have my sales folder, marketing has their folder, and that gets updated... And whatever cool thing we want to announce company-wide would be up [on the display.]',
          author: 'Sean Simkins',
          role: 'Sales Operations Manager, TCWGlobal',
        },
        {
          quote:
            "The ease of controlling so many different TVs and then personalizing each one at the same time to have the sales-directed metric, marketing included in that process and personalizing it... it's awesome.",
          author: 'Sean Simkins',
          role: 'Sales Operations Manager, TCWGlobal',
        },
      ],
      closingHeading: 'Change the way you connect today.',
      closingParagraph:
        'TCW chose RocketScreens to change the way it connects with its employees. By targeting the right audience with the right visual messaging, TCW has made delivering information smarter, simpler, and easier.',
    },
    cta: {
      heading: 'Change the way you connect today.',
      buttonLabel: 'Start Free Trial',
      buttonHref: '/free-trial',
    },
    seo: {
      title: 'TCWGlobal Transforms Internal Communications With Easy Digital Signage | RocketScreens',
      description:
        'With RocketScreens, companies can use integrations like HubSpot and Canva to display individualized dashboards and announcements on designated TV screens.',
    },
    legacyPath: '/tcwglobal',
  },
};

export const CASE_STUDIES_LIST: readonly CaseStudyConfig[] =
  CASE_STUDY_SLUGS.map((slug) => CASE_STUDIES_MAP[slug]);

export function isSupportedCaseStudySlug(slug: string): slug is CaseStudySlug {
  return (CASE_STUDY_SLUGS as readonly string[]).includes(slug);
}

export function getCaseStudyBySlug(slug: string): CaseStudyConfig | undefined {
  if (!isSupportedCaseStudySlug(slug)) {
    return undefined;
  }
  return CASE_STUDIES_MAP[slug];
}

export function getAllCaseStudySlugs(): readonly CaseStudySlug[] {
  return CASE_STUDY_SLUGS;
}
