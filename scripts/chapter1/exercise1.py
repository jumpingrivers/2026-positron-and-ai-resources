import pandas as pd
import matplotlib.pyplot as plt

happiness = pd.read_csv("data/2019.csv")

happiness.plot.scatter(x="GDP per capita", y="Score")
plt.show()
