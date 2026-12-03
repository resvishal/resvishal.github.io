// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "What I work on.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "post-tb-is-not-a-docking-problem",
        
          title: "TB Is Not a Docking Problem",
        
        description: "A short note on where tuberculosis research is actually failing",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/tb-is-not-a-docking-problem/";
          
        },
      },{id: "post-phd-applications-abroad-i-was-doing-everything-except-the-right-things",
        
          title: "PhD Applications Abroad: I Was Doing Everything Except the Right Things",
        
        description: "Lessons from applying without clarity — and what actually matters.",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/phd-applications-abroad/";
          
        },
      },{id: "post-molecular-dynamics-for-beginners-watching-proteins-move-step-by-step",
        
          title: "Molecular Dynamics for Beginners: Watching Proteins Move (Step-by-Step)",
        
        description: "A simple, beginner-friendly introduction to running your first MD simulation",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/molecular-dynamics-workflow-tutorial.md2026-04-05-molecular-dynamics-workflow-tutorial/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-dengue-protease",
          title: 'Dengue protease',
          description: "My master&#39;s thesis. Docking and simulation of inhibitors for the dengue NS2B/NS3 protease, and lab work that did not give a clear answer.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/MSc-dissertation-dengue-protease/";
            },},{id: "projects-stopping-pptt",
          title: 'Stopping PptT',
          description: "A simulation screen for inhibitors of an enzyme M. tuberculosis needs to survive.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/pptt/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%76%69%73%68%61%6C%72%6A%69@%62%69%63%70%75.%65%64%75.%69%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/resvishal", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/resvishal", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=qc6CJjYAAAAJ", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
