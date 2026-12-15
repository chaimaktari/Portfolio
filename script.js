// Language translations
const translations = {
    en: {
        // Navigation
        "name": "Chaima KTARI",
        "title": "Software Engineer",
        "nav.home": "Home",
        "nav.about": "About",
        "nav.experience": "Experience",
        "nav.education": "Education",
        "nav.skills": "Skills",
        "nav.languages": "Languages",
        "nav.projects": "Projects",
        "nav.campus": "Involvement",
        "nav.courses": "Certifications",
        "nav.contact": "Contact",
        
        // Hero Section
        "hero.greeting": "Hi, I'm <span class='highlight'>Chaima KTARI</span>",
        "hero.subtitle": "Software Engineer (FullStack Web Developer / AI Enthusiast)",
        "hero.cta": "Contact Me",
        
        // About Section
        "about.title": "About Me",
        "about.para1": "I am a recently graduated and passionate computer engineering professional, with diverse hands-on experience gained through several industry internships. My background combines a solid academic foundation with practical development experience in various environments.",
        "about.para2": "I communicate fluently in both French and English, allowing me to work effectively in international contexts. Driven by strong intellectual curiosity, I enjoy continuous learning and adapting to new technologies. My teamwork experience, strengthened through associative involvement, has taught me the importance of collaboration and active listening in delivering successful projects.",
        "about.para3": "Today, I am seeking to join a dynamic team where I can contribute to innovative projects while continuing to develop my skills within a supportive and stimulating environment.",
        "about.email": "Email:",
        "about.location": "Location:",
        "about.location.value": "Tunis, Tunisia",
        "about.availability": "Availability:",
        "about.availability.value": "Open to opportunities",
        
        // Experience Section
        "experience.title": "Professional Experience",
        "experience.internship": "Internship",
        "experience.achievements": "Key Achievements",
        
        // Job 1
       "experience.job1.title": "Full Stack .NET Developer (ASP.NET Core)",
        "experience.job1.company": "AsteelFlash, Tunis, Tunisia",
        "experience.job1.achievement1": "Design and development of a Full Stack application using .NET, including data flow management and business rules implementation.",
        "experience.job1.achievement2": "Implementation of an automated Excel file import system with direct database integration to eliminate manual entry and reduce errors.",
        "experience.job1.achievement3": "Development of custom user interfaces using HTML, CSS, and JavaScript.",
        "experience.job1.achievement4": "Implementation of automated processes in Python to ensure data integrity and compliance.",
        "experience.job1.achievement5": "Automated reel scanning system validating references by prototype from Excel and integrating only compliant data.",
        "experience.job1.achievement6": "Data analysis and KPI visualization using Power BI for performance monitoring, anomaly detection, and decision support.",
        "experience.job1.achievement7": "Work in an Agile SCRUM environment with close collaboration with business teams (user stories, sprints, meetings).",
        "experience.job1.achievement8": "Data persistence management using Entity Framework Core and SQL Server.",
        "experience.job1.achievement9": "Integration of an intelligent assistant based on an LLM (Ollama) to answer production and quality-related questions.",

        // Job 2
        "experience.job2.title": "Full Stack Developer — Java Spring Boot / React",
        "experience.job2.company": "Talan Tunisia — Tunis, Tunisia",
        "experience.job2.project": "PetaGora — Smart Pet Management, Healthcare & Tracking Platform",
        "experience.job2.description": "Designed and developed a full-stack web platform dedicated to intelligent pet management. The solution centralizes pet identification, healthcare records, vaccination history, nutrition and location data while facilitating communication between pet owners and veterinarians.",
        "experience.job2.achievement1": "Analyzed business requirements, designed the application architecture and developed the platform's functional modules.",
        "experience.job2.achievement2": "Developed REST APIs using Java and Spring Boot and integrated them with dynamic and interactive React user interfaces.",
        "experience.job2.achievement3": "Developed digital pet profiles centralizing identification details, breed information, vaccination records and healthcare data.",
        "experience.job2.achievement4": "Implemented real-time GPS tracking using simulated location data generated through Express.js, with interactive location visualization using Leaflet maps.",
        "experience.job2.achievement5": "Developed analytical dashboards for monitoring pet temperature, nutrition and health indicators.",
        "experience.job2.achievement6": "Integrated Firebase for real-time health alerts and geofencing notifications.",
        "experience.job2.achievement7": "Implemented instant messaging using WebSocket, email notifications and features connecting pet owners with veterinarians.",
        "experience.job2.achievement8": "Integrated blockchain-based functionalities for digital pet identification and breed information traceability.",
        "experience.job2.achievement9": "Implemented authentication, user management and application security using Spring Security.",
        "experience.job2.achievement10": "Designed and managed data persistence with Spring Data JPA and MySQL, and validated REST APIs using Postman.",

        
        // Job 3
        "experience.job3.title": "Odoo ERP Integration and Infrastructure",
        "experience.job3.company": "Tunisia, Tunis, Tunisia",
        "projects.project1.achievement1": "Installation and configuration of Odoo.",
        "projects.project1.achievement2": "Customization of ERP modules.",
        "projects.project1.achievement3": "Implementation of a Load Balancer for high availability.",


        // Education Section
        "education.title": "Education",
        "education.view-diploma": "View Diploma",
        "education.diploma3.alt": "Engineering Degree",
        "education.diploma2.alt": "Bachelor's Degree in Mechanics",
        "education.diploma1.alt": "Technical Sciences Baccalaureate",
        
        // Degree 1
        "education.degree1.title": "National Engineering Degree in Computer Science",
        "education.degree1.school": "Private Higher School of Engineering and Technology (ESPRIT)",
        "education.degree1.details": "Specialization: Web Development | Honors: Very Good | GPA: 16.03",

        // Degree 2
        "education.degree2.title": "National Bachelor's Degree in Mechanics",
        "education.degree2.school": "Higher Institute of Technological Studies of Beja (ISET)",
        "education.degree2.details": "Specialization: Mechatronics | Honors: Good | GPA: 13.34",
        
        // Degree 3
        "education.degree3.title": "Technical Sciences Baccalaureate",
        "education.degree3.school": "Bach Hamba High School, Bizerte",
        "education.degree3.details": "Honors: Passable | GPA: 9.85",
        
        // Skills Section
        "skills.title": "Skills",
        "skills.langages": "Programming Languages",
        "skills.frontend": "Frontend Development Frameworks",
        "skills.backend": "Backend Development Frameworks",
        "skills.BD": "Databases",
        "skills.devops": " DevOps & CI/CD",
        "skills.administration": "System and Network Administration",
        "skills.agile": "Agile Methods",
        "skills.analyse": "Data Analysis",
        "skills.tests": "Testing & Quality Assurance",
        
        // Languages Section
        "languages.title": "Languages",
        "languages.arabic": "Arabic",
        "languages.french": "French",
        "languages.english": "English",
        "languages.level.native": "Native language",
        "languages.level.b2": "Level B2",
        
        // Projects Section
        "projects.title": "Academic Projects",
        "projects.description": "Project Overview",
        "projects.features": "Key Features",
        "projects.achievements": "Technical Achievements",
        "projects.view.code": "View Code",
        "projects.view.github": "View Source Code",
        
        // Project 1
        "projects.project1.title": "CI/CD DevOps Pipeline with Jenkins",
        "projects.project1.subtitle": "École Supérieure Privée d'Ingénierie et Technologie (ESPRIT)",
        "projects.project1.description": "Implementation of a complete CI/CD pipeline for a Spring Boot application, automating integration, testing, security, containerization and deployment with real-time monitoring.",
        "projects.project1.achievement1": "Jenkins: Complete orchestration of the CI/CD pipeline.",
        "projects.project1.achievement2": "Git: Version management and continuous integration.",
        "projects.project1.achievement3": "JUnit: Automated unit tests with code coverage report.",
        "projects.project1.achievement4": "SonarQube: Static code analysis and continuous quality metrics.",
        "projects.project1.achievement5": "Docker: Containerization of the Spring Boot application.",
        "projects.project1.achievement6": "Docker Compose: Docker container orchestration.",
        "projects.project1.achievement7": "Nexus: Centralized management of artifacts and Docker images.",
        "projects.project1.achievement8": "Prometheus: Collection and monitoring of application metrics.",
        "projects.project1.achievement9": "Grafana: Visualization of performance and health dashboards.",
        "projects.project1.achievement10": "Trivy: Docker image security scanning.",
        
        // Project 2
        "projects.project2.title": "CoConsult ERP — Integrated Enterprise Resource Planning Platform",
        "projects.project2.subtitle": "Academic Project — ESPRIT",
        "projects.project2.description1": "Designed and developed a full-stack ERP platform to centralize and digitalize enterprise management, human resources and inventory operations.",
        "projects.project2.description2": "The platform provides a secure and unified management environment, integrating multiple business modules, interactive dashboards and performance indicators to support operational efficiency and data-driven decision-making.",
        "projects.project2.feature1": "Enterprise Management: administration of companies, subsidiaries, departments and business units.",
        "projects.project2.feature2": "Human Resources Management: employee records, contracts, assignments, attendance, absences and leave requests.",
        "projects.project2.feature3": "Inventory Management: products, categories, suppliers, stock movements and inventory availability alerts.",
        "projects.project2.feature4": "User Management: account administration, role management and access permissions.",
        "projects.project2.feature5": "Reporting & Analytics: interactive dashboards, KPI monitoring and Excel/PDF data exports.",
        "projects.project2.feature6": "Media & Document Management: cloud-based storage and management of images and media assets using Cloudinary.",
        "projects.project2.achievement1": "Analyzed business requirements, designed the application architecture and modeled enterprise data.",
        "projects.project2.achievement2": "Developed REST APIs using Java and Spring Boot, with data persistence managed through Spring Data JPA.",
        "projects.project2.achievement3": "Applied SOLID principles, Clean Code practices and Design Patterns to improve software maintainability.",
        "projects.project2.achievement4": "Secured APIs using Spring Security and JWT, implementing role-based access control and granular permissions.",
        "projects.project2.achievement5": "Developed dynamic and responsive user interfaces using Angular and TypeScript, including forms, interactive tables, filters and dashboards.",
        "projects.project2.achievement6": "Implemented unit and integration tests using JUnit and validated REST APIs with Postman.",
        "projects.project2.achievement7": "Documented REST APIs using Swagger/OpenAPI.",
        "projects.project2.achievement8": "Containerized the application with Docker and automated development workflows through Jenkins CI/CD pipelines.",
        "projects.project2.achievement9": "Implemented code quality analysis with SonarQube and managed collaborative development using Git.",

        // Project 3
        "projects.project3.title": "Cross-Platform Event Management",
        "projects.project3.subtitle": "Academic Project — ESPRIT",
        "projects.project3.description1": "Designed and developed a cross-platform event management and ticketing solution combining a web application and a desktop application.",
        "projects.project3.description2": "The platform centralizes event organization, participant management and ticketing operations, ensuring data synchronization between both applications for a consistent event management experience.",
        "projects.project3.feature1": "Event Management: event creation, organization, modification and consultation.",
        "projects.project3.feature2": "Ticketing System: management of event tickets and reservations.",
        "projects.project3.feature3": "Participant Management: registration management and attendance tracking.",
        "projects.project3.feature4": "Cross-Platform Access: access to event management features through web and desktop applications.",
        "projects.project3.feature5": "Data Synchronization: consistent data sharing and updates across both environments.",
        "projects.project3.achievement1": "Analyzed functional requirements and designed a cross-platform software solution.",
        "projects.project3.achievement2": "Developed the web application using Symfony 5 and the Model-View-Controller (MVC) architectural pattern.",
        "projects.project3.achievement3": "Developed a desktop application using JavaFX with interactive and user-friendly graphical interfaces.",
        "projects.project3.achievement4": "Implemented event management and ticketing functionalities.",
        "projects.project3.achievement5": "Integrated and synchronized data between the web and desktop applications.",
        "projects.project3.achievement6": "Managed source code using Git and GitHub.",
        
        // Contact Section
        "contact.title": "Contact Me",
        "contact.email": "Email",
        "contact.phone": "Phone",
        "contact.location": "Location",
        "contact.location.value": "Tunis, Tunisia",
        "contact.availability": "Availability",
        "contact.availability.value": "Open to Full-Stack and AI opportunities",
        "contact.note": "Feel free to contact me via email or LinkedIn to discuss collaborations or opportunities."
    },
    fr: {
        // Navigation (French text from HTML - included for completeness)
        "name": "Chaima KTARI",
        "title": "Ingénieure Informatique",
        "nav.home": "Accueil",
        "nav.about": "À propos",
        "nav.experience": "Expérience",
        "nav.education": "Éducation",
        "nav.skills": "Compétences",
        "nav.languages": "Langues",
        "nav.projects": "Projets",
        "nav.campus": "Implication",
        "nav.courses": "Certifications",
        "nav.contact": "Contact",
        
        // Hero Section
        "hero.greeting": "Bonjour, je suis <span class='highlight'>Chaima KTARI</span>",
        "hero.subtitle": "Ingénieure Informatique (Développeuse FullStack Web / Passionnée d'IA)",
        "hero.cta": "Contactez-moi",
        
        // About Section
        "about.title": "À propos de moi",
        "about.para1": "Je suis une jeune ingénieure informatique récemment diplômée et passionnée par les technologies, j'ai acquis une expérience professionnelle diversifiée à travers plusieurs stages en entreprise. Mon parcours allie une formation académique solide à une pratique concrète du développement dans des environnements variés.",
        "about.para2": "Je communique facilement en français et en anglais, ce qui me permet de travailler efficacement dans des contextes internationaux. Dotée d'une grande curiosité intellectuelle, j'aime apprendre en continu et m'adapter aux nouvelles technologies. Mon expérience en travail d'équipe, renforcée par mon engagement associatif, m'a enseigné l'importance de la collaboration et de l'écoute pour mener des projets à succès.",
        "about.para3": "Aujourd'hui, je souhaite intégrer une équipe dynamique afin de contribuer à des projets innovants tout en poursuivant le développement de mes compétences au sein d’un environnement stimulant et bienveillant.",
        "about.email": "Email:",
        "about.location": "Localisation:",
        "about.location.value": "Tunis, Bizerte",
        "about.availability": "Disponibilité:",
        "about.availability.value": "Ouverte aux opportunités",
        
        // Experience Section
        "experience.title": "Expérience Professionnelle",
        "experience.internship": "Stage",
        "experience.achievements": "Principales Réalisations",
        
        // Job 1
        "experience.job1.title": "Développeuse Full Stack .NET (ASP.NET Core)",
        "experience.job1.company": "AsteelFlash, Tunis, Tunisie",
        "experience.job1.achievement1":"Conception et développement d'une application Full Stack en DotNET, avec gestion des flux de données et des règles métier.",
        "experience.job1.achievement2": "Mise en place d'un système d'import automatique de fichiers Excel, avec intégration directe en base de données pour éliminer la saisie manuelle et réduire les erreurs.",
        "experience.job1.achievement3": "Développement d'interfaces utilisateur spécifiques en HTML, CSS et JavaScript.",
        "experience.job1.achievement4": "Implémentation de processus automatisés en Python pour assurer l'intégrité et la conformité des données.",
        "experience.job1.achievement5": "Système automatisé de scan des bobines, validant les références par prototype depuis Excel et intégrant uniquement les données conformes.",
        "experience.job1.achievement6": "Analyse des données collectées et visualisation des KPI avec Power BI pour le suivi des performances, la détection d'anomalies et le support à la décision.",
        "experience.job1.achievement7": "Travail en environnement Agile SCRUM, avec collaboration étroite avec les équipes métier (user stories, sprints, réunions).",
        "experience.job1.achievement8" : "Gestion de la persistance des données avec Entity Framework Core et SQL Server.",
        "experience.job1.achievement9": "Intégration d'un assistant intelligent basé sur un LLM (Ollama) pour répondre aux questions liées à la production et à la qualité.",
        
        // Job 2
        "experience.job2.title": "Développeuse Full Stack — Java Spring Boot / React",
        "experience.job2.company": "Talan Tunisia — Tunis, Tunisie",
        "experience.job2.project": "PetaGora — Plateforme intelligente de gestion, de santé et de suivi des animaux",
        "experience.job2.description": "Conception et développement d'une plateforme web Full Stack dédiée à la gestion intelligente des animaux de compagnie. La solution centralise les données d'identification, de santé, de vaccination, d'alimentation et de localisation des animaux, tout en facilitant les interactions entre les propriétaires et les vétérinaires.",
        "experience.job2.achievement1": "Analyse des besoins métiers, conception de l'architecture applicative et développement des différents modules fonctionnels de la plateforme.",
        "experience.job2.achievement2": "Développement d'API REST avec Java et Spring Boot, et intégration avec des interfaces utilisateurs dynamiques et interactives développées en React.",
        "experience.job2.achievement3": "Développement de profils numériques des animaux regroupant leurs informations d'identification, leur race, leur carnet de vaccination et leurs données de santé.",
        "experience.job2.achievement4": "Mise en place du suivi GPS en temps réel à partir de données de localisation simulées via Express.js, avec visualisation des déplacements sur des cartes interactives Leaflet.",
        "experience.job2.achievement5": "Création de tableaux de bord statistiques permettant de suivre la température, l'alimentation et les indicateurs de santé des animaux.",
        "experience.job2.achievement6": "Intégration de Firebase pour l'envoi de notifications en temps réel concernant les alertes de santé et de sortie de zone.",
        "experience.job2.achievement7": "Développement d'un système de messagerie instantanée avec WebSocket, intégration de notifications par e-mail et fonctionnalités de mise en relation avec les vétérinaires.",
        "experience.job2.achievement8": "Intégration de la blockchain pour l'identification numérique des animaux et la traçabilité des informations relatives à leur race.",
        "experience.job2.achievement9": "Mise en place de l'authentification, de la gestion des utilisateurs et de la sécurité applicative avec Spring Security.",
        "experience.job2.achievement10": "Modélisation et gestion de la persistance des données avec Spring Data JPA et MySQL, ainsi que validation des API REST avec Postman.",

        
        // Job 3
        "experience.job3.title":  "Intégration ERP Odoo et infrastructure",
        "experience.job3.company": " Tunisia, Tunis, Tunisie",
        "projects.project1.achievement1": "Installation et configuration d'Odoo.",
        "projects.project1.achievement2": "Personnalisation des modules ERP.",
        "projects.project1.achievement3": "Mise en place d'un Load Balancer pour la haute disponibilité.",

        // Education Section
        "education.title": "Éducation",
        "education.view-diploma": "Voir le diplôme",
        "education.diploma3.alt": "Diplôme d'Ingénieur",
        "education.diploma2.alt": "Licence en Mecanique",
        "education.diploma1.alt": "Baccalauréat Sciences Technique",
        
        // Degree 1
        "education.degree1.title": "Diplôme National d'Ingénieur en Informatique",
        "education.degree1.school": "École Supérieure Privée d'Ingénierie et Technologie (ESPRIT)",
        "education.degree1.details": "Spécialité: Développement Web | Mention: Très Bien | Moyenne : 16.87",
        
        // Degree 2
        "education.degree2.title": "Licence National en Mecanique",
        "education.degree2.school": "Institut Supérieur de Etudes Technologique de BEJA (ISET)",
        "education.degree2.details": "Spécialité: Mecatronique | Mention: Bien | Moyenne : 13.34",
        
        // Degree 3
        "education.degree3.title": "Baccalauréat Sciences Technique",
        "education.degree3.school": "Lycée Bach Hamba Bizerte",
        "education.degree3.details": "Mention: Passable | Moyenne 9.85",
        
        // Skills Section
        "skills.title": "Compétences",
        "skills.langages": "Langages de programmation",
        "skills.frontend": "Framework de développement Web Frontend",
        "skills.backend": "Framework de développement Web Backend",
        "skills.BD": "Bases de données",
        "skills.devops": " DevOps & CI/CD",
        "skills.administration": "Administration système et réseau",
        "skills.agile": "Méthodes Agile",
        "skills.analyse": "Analyse des données",
        "skills.tests": "Tests & Assurance Qualité",
        
        // Languages Section
        "languages.title": "Langues",
        "languages.arabic": "Arabe",
        "languages.french": "Français",
        "languages.english": "Anglais",
        "languages.level.native": "Langue maternelle",
        "languages.level.b2": "Niveau B2",
        
        // Projects Section
        "projects.title": "Projets Académiques",
        "projects.description": "Description du projet",
        "projects.features": "Fonctionnalités principales",
        "projects.achievements": "Réalisations techniques",
        "projects.view.code": "Voir le code",
        "projects.view.github": "Voir le code source",
        
        // Project 1
        "projects.project1.title": "Pipeline CI/CD DevOps avec Jenkins",
        "projects.project1.subtitle": "École Supérieure Privée d'Ingénierie et Technologie (ESPRIT)",
        "projects.project1.description": "Implémentation d'un pipeline CI/CD complet pour une application Spring Boot, automatisant l'intégration, les tests, la sécurité, la conteneurisation et le déploiement avec monitoring en temps réel.",
        "projects.project1.achievement1": "Jenkins : Orchestration complète du pipeline CI/CD.",
        "projects.project1.achievement2": "Git : Gestion de versions et intégration continue.",
        "projects.project1.achievement3": "JUnit : Tests unitaires automatisés avec rapport de couverture de code.",
        "projects.project1.achievement4": "SonarQube : Analyse statique de code et métriques de qualité en continu.",
        "projects.project1.achievement5": "Docker : Conteneurisation de l'application Spring Boot.",
        "projects.project1.achievement6": "Docker Compose : Orchestration du contenaire Docker.",
        "projects.project1.achievement7": "Nexus : Gestion centralisée des artefacts et image Docker.",
        "projects.project1.achievement8": "Prometheus : Collecte et monitoring des métriques applicatives.",
        "projects.project1.achievement9": "Grafana : Visualisation des dashboards de performance et santé.",
        "projects.project1.achievement10": "Trivy : Scan de sécurité de l'image Docker.",
        
        // Project 2
        "projects.project2.title": "CoConsult ERP — Plateforme intégrée de gestion d'entreprise",
        "projects.project2.subtitle": "Projet académique — ESPRIT",
        "projects.project2.description1": "Conception et développement d'une plateforme ERP Full Stack permettant de centraliser et de digitaliser les processus de gestion des entreprises, des ressources humaines et des stocks.",
        "projects.project2.description2": "La solution propose un environnement de gestion sécurisé, intégrant plusieurs modules métiers, des tableaux de bord interactifs et des indicateurs de performance pour faciliter le pilotage des activités et la prise de décision.",
        "projects.project2.feature1": "Gestion des entreprises : administration des sociétés, des filiales, des départements et des services.",
        "projects.project2.feature2": "Gestion des ressources humaines : gestion des employés, des contrats, des affectations, des absences et des demandes de congés.",
        "projects.project2.feature3": "Gestion des stocks : gestion des produits, des catégories, des fournisseurs, des mouvements de stock et des alertes de disponibilité.",
        "projects.project2.feature4": "Gestion des utilisateurs : administration des comptes, des rôles et des permissions.",
        "projects.project2.feature5": "Reporting et statistiques : tableaux de bord interactifs, suivi des KPI et export des données aux formats Excel et PDF.",
        "projects.project2.feature6": "Gestion documentaire et multimédia : stockage et gestion des images et ressources via Cloudinary.",
        "projects.project2.achievement1": "Analyse des besoins métiers, modélisation des données et conception de l'architecture applicative.",
        "projects.project2.achievement2": "Développement d'API REST avec Java et Spring Boot et gestion de la persistance des données avec Spring Data JPA.",
        "projects.project2.achievement3": "Application des principes SOLID, de Clean Code et des Design Patterns pour améliorer la maintenabilité du code.",
        "projects.project2.achievement4": "Sécurisation des API avec Spring Security et JWT, intégrant un contrôle d'accès basé sur les rôles et les permissions.",
        "projects.project2.achievement5": "Développement d'interfaces dynamiques et responsives avec Angular et TypeScript : formulaires, tableaux interactifs, filtres et dashboards.",
        "projects.project2.achievement6": "Réalisation de tests unitaires et d'intégration avec JUnit et validation des API avec Postman.",
        "projects.project2.achievement7": "Documentation des services REST avec Swagger/OpenAPI.",
        "projects.project2.achievement8": "Conteneurisation de l'application avec Docker et automatisation du cycle de développement via Jenkins et les pipelines CI/CD.",
        "projects.project2.achievement9": "Analyse de la qualité du code avec SonarQube et gestion collaborative du code source avec Git.",

        // Project 3
        "projects.project3.title": "Plateforme multiplateforme de gestion événementielle",
        "projects.project3.subtitle": "Projet académique — ESPRIT",
        "projects.project3.description1": "Conception et développement d'une solution multiplateforme dédiée à l'organisation et à la gestion des événements, intégrant une application web et une application desktop.",
        "projects.project3.description2": "La plateforme centralise la gestion des événements, des participants et de la billetterie. Elle assure la synchronisation des données entre les deux applications afin de garantir une gestion cohérente des activités événementielles.",
        "projects.project3.feature1": "Gestion des événements : création, modification, organisation et consultation des événements.",
        "projects.project3.feature2": "Billetterie : gestion des tickets et des réservations associées aux événements.",
        "projects.project3.feature3": "Gestion des participants : administration des inscriptions et suivi des participations.",
        "projects.project3.feature4": "Gestion multiplateforme : accès aux fonctionnalités depuis une application web et une application desktop.",
        "projects.project3.feature5": "Synchronisation des données : partage et mise à jour des informations entre les deux environnements.",
        "projects.project3.achievement1": "Analyse des besoins fonctionnels et conception d'une solution multiplateforme.",
        "projects.project3.achievement2": "Développement de l'application web avec Symfony 5 en respectant l'architecture MVC (Model-View-Controller).",
        "projects.project3.achievement3": "Développement d'une application desktop avec JavaFX, intégrant des interfaces graphiques interactives et ergonomiques.",
        "projects.project3.achievement4": "Implémentation des fonctionnalités de gestion événementielle et de billetterie.",
        "projects.project3.achievement5": "Intégration et synchronisation des données entre les applications Web et Desktop.",
        "projects.project3.achievement6": "Gestion du code source avec Git et GitHub.",
        
        // Contact Section
        "contact.title": "Contactez-moi",
        "contact.email": "Email",
        "contact.phone": "Téléphone",
        "contact.location": "Localisation",
        "contact.location.value": "Tunis, Tunisie",
        "contact.availability": "Disponibilité",
        "contact.availability.value": "Ouverte aux opportunités en développement Full-Stack,DevOps et IA",
        "contact.note": "N'hésitez pas à me contacter par email ou LinkedIn pour discuter de collaborations ou opportunités."
    }
};

// Language switching function
// Language switching function - VERSION CORRIGÉE
function switchLanguage(lang) {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            // Check if the element is a nav link (contains an icon)
            if (element.closest('.nav-links')) {
                // For nav links, only update the text content of the span
                const span = element.querySelector('span');
                if (span) {
                    span.textContent = translations[lang][key];
                }
            } else {
                // For other elements, update normally
                const translation = translations[lang][key];
                if (translation.includes('<span') || translation.includes('<i>') || translation.includes('<br>')) {
                    element.innerHTML = translation;
                } else {
                    element.textContent = translation;
                }
            }
        }
    });
    
    // Update form placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // Update image alt attributes
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
        const key = element.getAttribute('data-i18n-alt');
        if (translations[lang] && translations[lang][key]) {
            element.alt = translations[lang][key];
        }
    });
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update page title
    const name = document.querySelector('[data-i18n="name"]')?.textContent || 'Chaima KTARI';
    const title = document.querySelector('[data-i18n="title"]')?.textContent || 'Ingénieure Informatique';
    document.title = `${name} | ${title}`;
    
    // Save preference to localStorage
    localStorage.setItem('preferred-language', lang);
}

// ===== YOUR EXISTING FUNCTIONALITY =====

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 20,
                    behavior: 'smooth'
                });
                
                // Update active link
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// Update active link on scroll
function initActiveNavOnScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if(scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if(link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Form submission handling
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Get success message based on current language
            const currentLang = document.documentElement.lang || 'fr';
            const successMessages = {
                en: 'Thank you for your message! I\'ll get back to you soon.',
                fr: 'Merci pour votre message! Je vous répondrai bientôt.'
            };
            
            // Show appropriate success message
            alert(successMessages[currentLang] || successMessages.en);
            this.reset();
        });
    }
}

// Add animation on scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe elements to animate
    document.querySelectorAll('.timeline-item, .education-card, .involvement-card, .cert-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize animations
function initHeroAnimation() {
    const hero = document.querySelector('.hero');
    if(hero) {
        hero.style.opacity = '0';
        hero.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            hero.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            hero.style.opacity = '1';
            hero.style.transform = 'translateY(0)';
        }, 300);
    }
}

// ===== MAIN INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functions
    initSmoothScrolling();
    initActiveNavOnScroll();
    initContactForm();
    initScrollAnimations();
    initHeroAnimation();
    initDiplomaLightbox();
    initJenkinsfileLightbox();
    initPDFDownloads(); 
    // Initialize language system
    // Check for saved language preference or default to French
    const savedLang = localStorage.getItem('preferred-language') || 'fr';
    
    // Set up language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            switchLanguage(lang);
        });
    });
    
    // Apply initial language
    switchLanguage(savedLang);
});

// Lightbox functionality for diploma photos
function initDiplomaLightbox() {
    const lightbox = document.getElementById('diploma-lightbox');
    const lightboxImage = lightbox.querySelector('.lightbox-image');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    
    // Open lightbox when clicking on diploma thumbnails
    document.querySelectorAll('.photo-thumbnail').forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            const fullsizeImage = this.getAttribute('data-fullsize');
            const altText = this.querySelector('img').getAttribute('alt');
            
            lightboxImage.src = fullsizeImage;
            lightboxImage.alt = altText;
            lightboxCaption.textContent = altText;
            
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });
    
    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        setTimeout(() => {
            lightboxImage.src = '';
        }, 300);
    }
    
    // Close on X button click
    closeBtn.addEventListener('click', closeLightbox);
    
    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    // Close on mobile swipe down
    let touchStartY = 0;
    lightbox.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
    });
    
    lightbox.addEventListener('touchend', function(e) {
        const touchEndY = e.changedTouches[0].clientY;
        if (touchEndY - touchStartY > 100) { // Swiped down
            closeLightbox();
        }
    });
}

// Fonction pour le lightbox du Jenkinsfile
function initJenkinsfileLightbox() {
    const jenkinsfileLightbox = document.getElementById('jenkinsfile-lightbox');
    const jenkinsfileCode = document.querySelector('.jenkinsfile-code');
    const copyBtn = document.querySelector('.copy-jenkinsfile-btn');
    const closeBtn = jenkinsfileLightbox.querySelector('.lightbox-close');
    
    // Ouvrir le lightbox
    document.querySelectorAll('.view-jenkinsfile-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            jenkinsfileLightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Fermer le lightbox
    function closeLightbox() {
        jenkinsfileLightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    
    closeBtn.addEventListener('click', closeLightbox);
    
    // Fermer en cliquant en dehors
    jenkinsfileLightbox.addEventListener('click', function(e) {
        if (e.target === jenkinsfileLightbox) {
            closeLightbox();
        }
    });
    
    // Copier le code
    copyBtn.addEventListener('click', function() {
        const codeToCopy = jenkinsfileCode.textContent;
        
        navigator.clipboard.writeText(codeToCopy)
            .then(() => {
                const originalHTML = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Copié!';
                this.classList.add('copied');
                
                setTimeout(() => {
                    this.innerHTML = originalHTML;
                    this.classList.remove('copied');
                }, 2000);
            })
            .catch(err => {
                console.error('Erreur de copie:', err);
            });
    });
    
    // Fermer avec Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && jenkinsfileLightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
}

// Fonction pour gérer les téléchargements PDF
function initPDFDownloads() {
    const pdfFiles = {
        'az900-module1.pdf': 'assets/PDF/Coursera 2KP2WEFELPLV.pdf',
        'az900-module2.pdf': 'assets/PDF/Coursera_course2.pdf',
        'az900-module3.pdf': 'assets/PDF/Course3.pdf',
        'az900-module4.pdf': 'assets/PDF/Course4.pdf'
    };
    
    // Ajouter l'événement click sur chaque bouton
    document.querySelectorAll('.download-pdf-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const pdfName = this.getAttribute('data-pdf');
            const pdfPath = pdfFiles[pdfName];
            
            if (pdfPath) {
              
                const downloadLink = document.createElement('a');
                downloadLink.href = pdfPath;
                downloadLink.download = pdfName;
                downloadLink.target = '_blank'; 
                
               
                document.body.appendChild(downloadLink);
                downloadLink.click();
                document.body.removeChild(downloadLink);
                
                
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i> Téléchargé!';
                this.style.background = '#10b981';
                this.style.borderColor = '#10b981';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '';
                    this.style.borderColor = '';
                }, 2000);
            } else {
                alert('Fichier non disponible');
            }
        });
    });
}






