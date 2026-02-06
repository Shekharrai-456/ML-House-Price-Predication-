## House Price Prediction Using Machine Learning

##  Project Overview

This project is developed as part of the **2-Week Professional Training Program in Machine Learning**.
The goal of this project is to **predict house prices** based on various features such as area, number of bedrooms, bathrooms, floors, year built, and other property details using **Machine Learning regression techniques**.

The trained model is integrated with a **Flask web application** and deployed online, allowing users to enter house details and get a predicted price.

---

## Problem Statement

Manually estimating house prices is difficult and often inaccurate.
This project uses **Machine Learning** to automatically predict house prices based on historical data.

**Type of Problem:** Regression
**Target Variable:** House Price

---

## Dataset Description

The dataset is taken from **Kaggle** and contains the following columns:

| Column Name | Description              |
| ----------- | ------------------------ |
| Area        | Total area of the house  |
| Bedrooms    | Number of bedrooms       |
| Bathrooms   | Number of bathrooms      |
| Floors      | Number of floors         |
| YearBuilt   | Year the house was built |
| Location    | Location of the house    |
| Condition   | Condition (old / new)    |
| Garage      | Availability of garage   |
| Price       | House price (Target)     |

The `Id` column was removed as it does not affect prediction.

---

## Machine Learning Workflow

The project follows a standard Machine Learning pipeline:

1. Problem definition
2. Data loading and inspection
3. Data cleaning and preprocessing
4. Exploratory Data Analysis (EDA)
5. Feature encoding and scaling
6. Train-test split
7. Model training
8. Model evaluation
9. Model saving using Joblib
10. Web integration and deployment

---

## Technologies Used

* **Programming Language:** Python
* **Libraries:**

  * NumPy
  * Pandas
  * Matplotlib
  * Seaborn
  * Scikit-learn
  * Joblib
* **Web Framework:** Flask
* **Deployment Platform:** Render
* **Frontend:** HTML, CSS, JavaScript

---

## 🤖 Machine Learning Model

* **Algorithm Used:** Linear Regression
* Chosen because it is simple, efficient, and suitable for numerical regression problems.
* The trained model is saved as a `.pkl` file and reused during deployment.

---

## 🌐 Web Application

The Flask web application:

* Takes user input through an HTML form
* Sends data to the trained ML model
* Predicts the house price
* Displays the predicted price on the web page

---

## Project Folder Structure

```
house_price_app/
│
├── app.py
├── house_price_model.pkl
├── requirements.txt
├── Procfile
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
```

---

## How the Project Works

1. User enters house details on the website
2. Flask receives the input
3. Input is passed to the trained ML model
4. Model predicts the house price
5. Predicted price is displayed to the user

---

## Conclusion

This project demonstrates how **Machine Learning models can be built, trained, and deployed as real-world web applications**.
It combines data analysis, machine learning, and web development into a single end-to-end project.

---

## Academic Purpose

This project was completed as the **final project for the 2-Week Professional Machine Learning Training Program** and demonstrates practical understanding of ML concepts and deployment.

---
