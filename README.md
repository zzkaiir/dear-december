# Dear December
A personal wishlist and gift planning platform built with Node.js, Express, EJS, and MongoDB. Users can save wishes with photos, organize them into collections, plan gifts for family and friends, and track their gift budget


## Team Members
- Kairbekova Zarina
- Kuzhiyeva Kamila


Team 7 - Web Development II


## Project Description
Dear December is a personal wishlist and gift planning web application that helps users organize their wishes, manage gift ideas, and plan presents for family and friends. Users can create wishlists, organize items into collections, manage recipients, track gift expenses, and stay within their budget.
The application also provides search, filtering, sorting, pagination, currency conversion, and REST API functionality


### Target Users
The application is intended for individuals who want to organize their personal wishlists, keep track of gift ideas, and manage their spending during the holiday season


## Features


### Wishlist Management
- Create, view, edit, and delete wishes
- Add wish titles, descriptions, categories, priorities, and prices
- Add photos using image URLs or file uploads
- Search wishes by title
- Filter wishes by category and priority
- Sort wishes by different fields
- Navigate through multiple pages using pagination


### Collection Management
- Create, view, edit, and delete collections
- Organize wishes into different collections
- View wishes belonging to a specific collection


### Recipient Management
- Create, view, edit, and delete gift recipients
- Organize gift plans for different people


### Gift Planning
- Create, view, edit, and delete gifts
- Assign gifts to recipients
- Add gift prices and photos
- Track gift statuses:
  - Planned
  - Purchased
  - Wrapped


### Budget Tracking
- Set and update a gift budget
- Track planned gift expenses
- View the remaining budget
- Monitor spending and over-budget amounts


### Currency Conversion
- Convert currency using an external exchange rate API
- Display gift expenses in US dollars
- Retrieve exchange rate information using Axios


### REST API
- Retrieve wishes as JSON
- Retrieve gifts as JSON
- Access REST API endpoints for application data


### Additional Features
- Responsive website design
- Shared EJS layout and reusable partials
- Server-side form validation
- Error messages for invalid input
- Custom 404 error page
- Centralized error-handling middleware
- Image upload with file validation


## Technologies Used


### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose


### Frontend
- EJS
- HTML5
- CSS3
- JavaScript


### Libraries and Tools
- Axios - external API requests
- Multer - image uploading
- dotenv - environment variable management
- Nodemon - development server
- Git and GitHub - version control and collaboration


## Installation and Setup


### 1. Clone the repository


```bash
git clone https://github.com/zzkaiir/dear-december.git
```


### 2. Navigate to the project directory


```bash
cd dear-december
```


### 3. Install dependencies


```bash
npm install
```


### 4. Configure environment variables


Create a `.env` file in the root directory of the project


Use the following variables:


```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/dear_december
```


You can use the provided `.env.example` file as a reference


### 5. Start MongoDB


Make sure your local MongoDB server is running before starting the application


### 6. Populate the database


Run the following command to insert sample data:


```bash
node seed.js
```


The seed script creates 24 sample documents across five models:


- 12 wishes
- 3 collections
- 3 recipients
- 5 gifts
- 1 budget


The script checks for existing sample records before inserting new ones to help prevent duplicates


### 7. Start the application


```bash
npm start
```


The application will run at:


`http://localhost:3000`


### Development Mode


To start the application with automatic server restarts during development, run:


```bash
npm run dev
```


## Environment Variables


| Variable | Description | Example |
|---|---|---|
| PORT | Port used by the application | 3000 |
| MONGODB_URI | MongoDB connection string | mongodb://127.0.0.1:27017/dear_december |


## Database Models


The application uses the following Mongoose models:


- Wish - stores wishlist items and their details
- Collection - stores groups of wishes
- Gift - stores planned gifts, prices, and statuses
- Recipient - stores information about gift recipients
- Budget - stores the user's gift budget


Wishes are connected to collections, and gifts are connected to recipients through MongoDB ObjectId references


## Screenshots
### 1. Wishlist
![Wishlist](screenshots/01-wishlist.png)


### 2. Collections
![Collections](screenshots/02-collections.png)


### 3. Gift Budget
![Gift Budget](screenshots/03-gift-budget.png)


### 4. Gift Planner
![Gift Planner](screenshots/04-gift-planner.png)


### 5. Add Wish
![Add Wish](screenshots/05-add-wish.png)


### 6. Form Validation
![Form Validation](screenshots/06-validation.png)




## Work Division
### Kamila Kuzhiyeva - Wishlist Management


- Developed the Wish and Collection models, controllers, routes, and EJS views
- Implemented CRUD operations for wishes and collections
- Added search, filtering, sorting, and pagination for wishes
- Implemented image uploading for wishes


### Zarina Kairbekova - Gift Planning


- Developed the Gift and Recipient models, controllers, routes, and EJS views
- Implemented CRUD operations for gifts and recipients
- Added gift statuses: Planned, Purchased, and Wrapped
- Implemented budget tracking
- Implemented image uploading for gifts


### Shared Responsibilities
Both team members contributed to:
- Setting up the project structure and MongoDB connection
- Developing the shared website layout, design, and navigation
- Implementing the custom 404 page and centralized error handling
- Creating the database seeding script (`seed.js`)
- Integrating the currency exchange rate API using Axios
- Implementing REST API endpoints for wishes and gifts
- Testing the application and fixing errors
- Preparing project documentation and the database diagram
- Maintaining the AI log and preparing the AI declaration
- Contributing to the shared GitHub repository


## GitHub Repository
[https://github.com/zzkaiir/dear-december](https://github.com/zzkaiir/dear-december)


## AI Declaration
We, Kuzhiyeva Kamila and Kairbekova Zarina, declare that we used ChatGPT and Deepseek during the development of our Dear December web application.
ChatGPT was used to give examples of the codes , debugging, CRUD functionality, explain image uploads, and error handling. Approximately 35% of the initial code was generated with AI assistance.
We mainly worked independently on the website design, project organization, sample data, testing functionality, writing codes and we also do database models.
All AI-generated suggestions were reviewed, tested, and corrected when necessary. We confirm that both team members understand the entire codebase and take full responsibility for the final project.


Team Members:
- Kairbekova Zarina
- Kuzhiyeva Kamila