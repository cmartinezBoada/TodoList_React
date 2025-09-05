# 📝 Todo List App (React)

This is a simple **Todo List application built with React**. It demonstrates how to use **React state and props** to manage a list of tasks that can be created, completed, and deleted.

## ✨ Features
- Add new todos with the input form
- Mark todos as **completed**
- Delete todos once they are completed
- Todos are split into **Incomplete** and **Completed** sections

## 🛠️ How it works
- **App.jsx** → main component, holds the **state** (`completedTodos`, `inCompletedTodos`) and updates it with helper functions
- **TodoList.jsx** → displays the todo lists, passing callbacks down to children
- **NewTodoForm.jsx** → controlled form to create a new todo, calls back into `App` via `onCreateClicked`
- **TodoListItem.jsx** → renders a single todo item, with buttons to complete or delete it depending on its status

## 🚀 Tech Stack
- React (functional components + hooks)
- JavaScript (ES6)
- CSS for styling

## ▶️ Run Locally
1. Clone the repo:  
   `git clone https://github.com/cmartinezBoada/TodoList_React.git`
2. Install dependencies:  
   `npm install`
3. Start the development server:  
   `npm start`
4. Open your browser at [http://localhost:3000](http://localhost:3000)

## 🌍 Deployment
This project is deployed on [Vercel](https://vercel.com). After pushing changes to your GitHub repository, Vercel will automatically build and deploy the latest version.  

Live app: **[Your Vercel App URL](https://todo-list-react-five-kappa.vercel.app)**

## 📸 Demo (Optional)
Add a screenshot or GIF of the app in action:  

![Todo App Screenshot](./screenshot.png)
