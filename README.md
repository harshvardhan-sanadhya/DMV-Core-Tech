# Semi-Supervised Image Classification Using Limited Labels on Fashion-MNIST

## Project Overview

This project implements a semi-supervised image classification system using the Fashion-MNIST dataset. The objective is to train a model using only a limited amount of labeled data while utilizing unlabeled data through pseudo-labeling techniques.

The project compares multiple deep learning architectures and analyzes their performance under limited labeled data conditions.

---

## Problem Statement

In real-world scenarios, obtaining labeled data is expensive and time-consuming. However, a large amount of unlabeled data is often available. This project explores how semi-supervised learning can improve image classification performance using limited labeled samples.

---

## Objectives

* Train a model using limited labeled data.
* Create labeled and unlabeled datasets.
* Implement pseudo-labeling techniques.
* Compare multiple deep learning models.
* Evaluate model performance.
* Test the final model on unseen images.

---

## Dataset

Dataset: Fashion-MNIST

Dataset Details:

* Total images: 70,000
* Training images: 60,000
* Test images: 10,000
* Image size: 28 × 28
* Grayscale images
* Number of classes: 10

Classes:

1. T-shirt/top
2. Trouser
3. Pullover
4. Dress
5. Coat
6. Sandal
7. Shirt
8. Sneaker
9. Bag
10. Ankle boot

---

## Methodology

### Step 1: Data Loading

* Load Fashion-MNIST dataset
* Normalize images
* Reshape image dimensions

### Step 2: Semi-Supervised Setup

* Split training data:

  * 10% labeled data
  * 90% unlabeled data

### Step 3: Baseline Training

Models used:

* Custom CNN
* VGG16
* ResNet50

### Step 4: Pseudo-Labeling

Workflow:

Labeled Data → Train Model → Predict Unlabeled Data → Generate Pseudo Labels → Combine Data → Retrain Model

### Step 5: Model Comparison

Models were compared using:

* Accuracy
* Training time
* Overall performance

---

## Results

| Model      | Accuracy                 |
| ---------- | ------------------------ |
| Custom CNN | 85.98%                   |
| VGG16      | 55%                      |
| ResNet50   | 45%                      |

Custom CNN showed better performance for Fashion-MNIST because the dataset contains small grayscale images.

---

## Technologies Used

* Python
* TensorFlow
* Keras
* NumPy
* Matplotlib
* OpenCV
* Jupyter Notebook

---

## Project Structure

project/

├── data/

├── models/

│ ├── custom_cnn_model.h5

│ ├── vgg16_model.h5

│ └── resnet50_model.h5

├── notebooks/

│ ├── data_preprocessing.ipynb

│ ├── custom_cnn_training.ipynb

│ ├── model_comparison.ipynb

│ └── final_testing.ipynb

├── README.md

---

## Conclusion

The project demonstrates that semi-supervised learning can effectively utilize limited labeled data. Among all tested architectures, the Custom CNN achieved the best performance and proved more suitable than deeper transfer learning models for Fashion-MNIST classification.

---

## Future Work

* Improve pseudo-label generation techniques
* Experiment with different confidence thresholds
* Test additional architectures
* Deploy the model as a web application
