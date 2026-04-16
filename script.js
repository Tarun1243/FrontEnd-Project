let data = [
{
    title: "Java",
    paragraph:"Java is a powerful, object-oriented programming language widely used for building enterprise-level applications, Android apps, and large systems. It follows the principle of 'write once, run anywhere' using the Java Virtual Machine (JVM).",
    color: "#f9a825"
},
{
    title: "Python",
    paragraph: "Python is a high-level, easy-to-learn programming language known for its simple syntax and readability. It is widely used in web development, data science, artificial intelligence, automation, and scripting.",
    color: "#e91e63"
},
{
    title: "JavaScript",
     paragraph: "JavaScript is a versatile programming language mainly used for web development. It allows developers to create interactive and dynamic web pages, and it runs directly in the browser as well as on servers using Node.js.", 
    color: "#c511ff"
}
];

let container = document.getElementById("cardsContainer");

data.forEach((item, index) => {
    const card = `
        <div class="card">
            <div class="top" style="background:${item.color}">
                ${index }
            </div>

            <div class="content">
                <h2>${item.title}</h2>
                <p>${item.paragraph}</p>
                <button style="background:${item.color}">Read More</button>
            </div>
        </div>
    `;

    
});
