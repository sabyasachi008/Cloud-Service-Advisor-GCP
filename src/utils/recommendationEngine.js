export const questions = [
    {
        id: 'workload',
        text: 'What type of workload are you building?',
        options: [
            { value: 'web', label: 'Web Application', icon: '🌐' },
            { value: 'mobile', label: 'Mobile Backend', icon: '📱' },
            { value: 'data', label: 'Data Processing', icon: '📊' },
            { value: 'ml', label: 'Machine Learning', icon: '🤖' },
            { value: 'streaming', label: 'Event Streaming', icon: '📡' },
        ],
    },
    {
        id: 'traffic',
        text: 'What is your expected traffic volume?',
        options: [
            { value: 'low', label: 'Low (Internal/Startup)', icon: '🌱' },
            { value: 'medium', label: 'Medium (Growing Business)', icon: '🚀' },
            { value: 'high', label: 'High (Enterprise/Global)', icon: '🏢' },
        ],
    },
    {
        id: 'data',
        text: 'What is your primary data requirement?',
        options: [
            { value: 'relational', label: 'Structured (SQL)', icon: '🗄️' },
            { value: 'nosql', label: 'Flexible / Document (NoSQL)', icon: '📄' },
            { value: 'analytics', label: 'Big Data / Analytics', icon: '📈' },
            { value: 'files', label: 'Images / Videos / Files', icon: '📁' },
        ],
    },
    {
        id: 'budget',
        text: 'What is your budget sensitivity?',
        options: [
            { value: 'low', label: 'Cost-Conscious', icon: '💰' },
            { value: 'medium', label: 'Balanced', icon: '⚖️' },
            { value: 'high', label: 'Performance prioritized', icon: '⚡' },
        ],
    },
];

export function getRecommendations(answers) {
    const { workload, traffic, data, budget } = answers;

    const recommendations = {
        compute: null,
        database: null,
        storage: null,
    };

    // Compute Recommendations
    if (workload === 'ml') {
        recommendations.compute = {
            name: 'Vertex AI / Compute Engine (GPU)',
            desc: 'Managed ML platform or VMs with accelerators.',
            reason: 'Ideal for training and serving machine learning models.',
        };
    } else if (workload === 'mobile' || (workload === 'web' && traffic !== 'high')) {
        recommendations.compute = {
            name: 'Cloud Run',
            desc: 'Fully managed serverless container platform.',
            reason: 'Great for stateless apps, scales to zero, pay-per-use.',
        };
    } else if (workload === 'web' && traffic === 'high') {
        recommendations.compute = {
            name: 'Google Kubernetes Engine (GKE)',
            desc: 'Managed Kubernetes service.',
            reason: 'Best for complex microservices and high-scale orchestration.',
        };
    } else if (workload === 'data' || workload === 'streaming') {
        recommendations.compute = {
            name: 'Dataflow',
            desc: 'Unified stream and batch data processing.',
            reason: 'Purpose-built for processing large datasets and streams.',
        };
    } else {
        // Fallback or specific cases
        recommendations.compute = {
            name: 'Compute Engine',
            desc: 'Secure and customizable virtual machines.',
            reason: 'Maximum control over the OS and dependencies.',
        };
    }

    // Database Recommendations
    if (data === 'relational') {
        if (traffic === 'high' && budget !== 'low') {
            recommendations.database = {
                name: 'Cloud Spanner',
                desc: 'Fully managed relational database with unlimited scale.',
                reason: 'Global consistency and horizontal scaling for enterprise needs.',
            };
        } else {
            recommendations.database = {
                name: 'Cloud SQL',
                desc: 'Fully managed relational database (MySQL, PostgreSQL, SQL Server).',
                reason: 'Standard for relational data, easy migration from on-prem.',
            };
        }
    } else if (data === 'nosql') {
        if (workload === 'mobile') {
            recommendations.database = {
                name: 'Firestore',
                desc: 'Serverless document database.',
                reason: 'Real-time sync and offline support, perfect for mobile.',
            };
        } else {
            recommendations.database = {
                name: 'Bigtable',
                desc: 'Wide-column NoSQL database.',
                reason: 'High throughput and low latency for massive datasets.',
            };
        }
    } else if (data === 'analytics') {
        recommendations.database = {
            name: 'BigQuery',
            desc: 'Serverless, highly scalable data warehouse.',
            reason: 'Fast SQL analytics on petabytes of data.',
        };
    } else {
        // Default for files or others if selected as 'data' logic quirk, but files usually map to storage
        recommendations.database = {
            name: 'Firestore',
            desc: 'Flexible NoSQL for general app data.',
            reason: 'Good general purpose option if data structure varies.',
        };
    }

    // Storage Recommendations
    if (data === 'files') {
        recommendations.storage = {
            name: 'Cloud Storage',
            desc: 'Object storage for companies of all sizes.',
            reason: 'Best for storing unstructured data like images, video, and backups.',
        };
    } else {
        // Even if not strictly selected 'files', most apps need some storage
        recommendations.storage = {
            name: 'Cloud Storage',
            desc: 'Object storage.',
            reason: 'Universal solution for static assets and backups.',
        };
    }

    return recommendations;
}
