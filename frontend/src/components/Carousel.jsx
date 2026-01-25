import "../App.css";
import { CarouselCard } from "./CarouselCard";
export const Carousel = () => {
  const cardData = [
    {
      id: 1,
      header: "Todo-List",
      content: `I have created todo-list using MERN Stack where you can add,update and delete the your task.
      Before running the code, start the server.
     Copy this url "https://todo-list-backend-a2gm.onrender.com" and the paste in the address bar of your browser.
      To understand the working of this project.
      Click On 'Run Code' Button to run the Project. 
      Click On 'Source Code' Button to view the source code. `,
      runURL: "https://todo-list-frontend-av1z.onrender.com",
      sourceURL: "https://github.com/raman-sagar/MERN-Stack-Projects",
    },
    {
      id: 2,
      header: "Movie-Explorer",
      content: `This is the mini-project where you can search your favorite movies and get the details of the movie.This project is build using a react.js
        To understand the working of this project.
      Click On 'Run Code' Button to run the Project. 
      Click On 'Source Code' Button to view the source code. `,
      runURL: "https://filmyfun.netlify.app/",
      sourceURL: "https://github.com/raman-sagar/React-Projects",
    },
    {
      id: 3,
      header: "Expense Tracker",
      content: `This is the mini-project build by using React.js where you can add your expenses and get the total amount spent by you.
      To understand the working of this project.
      Click On 'Run Code' Button to run the Project. 
      Click On 'Source Code' Button to view the source code. `,
      runURL: "https://expensetracker9389.netlify.app/",
      sourceURL: "https://github.com/raman-sagar/React-Projects",
    },
    {
      id: 4,
      header: "Shoping Card",
      content: `This is the mini-project build by using React.js where you can add your products in the shoping cart.
      To understand the working of this project.
      Click On 'Run Code' Button to run the Project. 
      Click On 'Source Code' Button to view the source code. `,
      runURL: "https://shopincard9389.netlify.app/cart",
      sourceURL: "https://github.com/raman-sagar/React-Projects",
    },
    {
      id: 5,
      header: "MERN Projects",
      content: `Some other projects are comming soon...`,
      runURL: "#",
      sourceURL: "#",
    },
  ];
  return (
    <div className="carousel">
      {cardData.map((obj1) => (
        <CarouselCard
          key={obj1.id}
          header={obj1.header}
          content={obj1.content}
          runURL={obj1.runURL}
          sourceURL={obj1.sourceURL}
        />
      ))}
    </div>
  );
};
