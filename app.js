const reviews = [
    {
        id: 1,
        name: "Susan Smith",
        job: "Frontend web developer",
        img:
            "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-2_ipcjws.jpg",
        text:
            "Susan is a front-end web developer who specializes in creating responsive and user-friendly interfaces for modern web applications. They have experience working with HTML, CSS, JavaScript, and frameworks such as React. Their passion lies in improving user experience and ensuring websites are both visually appealing and highly functional across different devices.",
    },
    {
        id: 2,
        name: "Sophia Ramirez",
        job: "Cybersecurity analyst",
        img:
            "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-3_rxtqvi.jpg",
        text:
            "Sophia works as a cybersecurity analyst focused on protecting systems and networks from digital threats. They regularly monitor security logs, identify vulnerabilities, and implement strategies to prevent unauthorized access. Their expertise includes ethical hacking, penetration testing, and maintaining secure IT infrastructures for organizations.",
    },
    {
        id: 3,
        name: "Liam Patel",
        job: "Data analyst",
        img:
            "https://res.cloudinary.com/diqqf3eq2/image/upload/v1586883334/person-4_t9nxjt.jpg",
        text:
            "Liam is a data analyst with a strong interest in machine learning and artificial intelligence. They use tools such as Python, SQL, and data visualization platforms to extract insights from large datasets. Their work helps businesses make informed decisions by identifying trends, predicting outcomes, and improving operational efficiency.",
    },
    {
        id: 4,
        name: "Emma Johnson",
        job: "Cloud Computing Engineer",
        img:
            "https://upload.wikimedia.org/wikipedia/commons/e/e3/Paris_Hilton_at_Sundance_Film_Festival_2008.jpg",
        text:
            "Emma is a cloud computing engineer responsible for managing scalable and reliable cloud-based systems. They work with platforms like AWS and Azure to deploy applications, optimize server performance, and ensure data availability. Their role involves automating infrastructure and supporting modern DevOps practices within development teams.",
    },
];

const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const randomBtn = document.querySelector('.random-btn');

// set starting item
let currentItem = 0;

// load initial item
window.addEventListener('DOMContentLoaded', function(e){
    showPerson(currentItem);
});

function showPerson(person){
    const item = reviews[person];
    img.src = item.img;
    author.textContent = item.name;
    job.textContent = item.job;
    info.textContent = item.text;
}

nextBtn.addEventListener('click', function(){
    currentItem++;

    if (currentItem > reviews.length - 1){
        currentItem = 0;
    }
    showPerson(currentItem);
});

prevBtn.addEventListener('click', function(){
    currentItem--;

    if (currentItem < 0){
        currentItem = reviews.length - 1;
    }
    showPerson(currentItem);
});

randomBtn.addEventListener('click', function(){
    currentItem = Math.floor(Math.random() * reviews.length);
        
    showPerson(currentItem);
});