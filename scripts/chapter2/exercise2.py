import pandas as pd
import matplotlib.pyplot as plt

happiness = pd.read_csv("data/2019.csv")

# Top 10 happiest countries
top_10 = happiness.sort_values("Score", ascending=False).head(10)

# Scatterplot of generosity vs happiness score for the top 10
fig, ax = plt.subplots()
ax.scatter(top_10["Generosity"], top_10["Happiness_Score"], s=60, color="steelblue")
for _, row in top_10.iterrows():
    ax.text(row["Generosity"], row["Happiness_Score"] + 0.02,
            row["Country or region"], fontsize=8)
ax.set_title("Generosity vs Happiness: Top 10 Countries (2019)")
ax.set_xlabel("Generosity")
ax.set_ylabel("Happiness score")
plt.show()
