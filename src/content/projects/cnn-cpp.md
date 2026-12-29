---
title: Convolutional Neural Network
description: Implementation of a convolutional neural network from scratch in C++.
year: 2026
diagram: ../../assets/diagrams/cnn-cpp.svg
diagramAlt: "Flow diagram: input image, 3x3 convolution layer, pooling layer, multiple dense layers, classification."
photo: ../../assets/diagrams/cnn-cpp.png
photoAlt: "Flow diagram of the network's layers."
---

Tested by running on [Fashion-MNIST](https://www.kaggle.com/datasets/zalando-research/fashionmnist) and a subset of the [Fruits 360](https://www.kaggle.com/datasets/moltean/fruits) dataset.

[Code on GitHub](https://github.com/nathanter/cnn-cpp)

## Results

Fashion-MNIST, 10 classes:

- Trial 1: 90.04% accuracy. 20 epochs, 10 convolution filters, hidden layer size 64.
- Trial 2: 91.77% accuracy. 17 epochs, 32 convolution filters, hidden layer size 64.
- Trial 3: 80.23% accuracy. 5 epochs, only 1 dense layer.
- Trial 4: 92.23% accuracy. 20 epochs, 40 convolution filters, hidden layer size 64.

Fruits 360, 6 classes (the first 6 folders of apples):

- Trials 1–3: about 30% accuracy.

The accuracy for Fruits 360 is not as high as normal image classification should be. This is because the fruit images require 3D convolution to consider the multiple channels of colors, but this implementation does not have 3D convolution. The results were still taken to compare with the other dataset.
