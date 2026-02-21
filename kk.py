import numpy as np
import matplotlib.pyplot as plt

# Data
hunger_people = 0.673   # billion people (2024)
food_waste = 1.05       # billion tonnes (2022)

categories = np.array(["🍽️ Hunger", "🗑️ Food Waste"])
values = np.array([hunger_people, food_waste])

# Colors (infographic style)
colors = ["#FF6B6B", "#FFD93D"]

plt.figure(figsize=(7,5), facecolor="white")

# Rounded bars
bars = plt.bar(categories, values, color=colors, width=0.5)

# Add numbers inside bars
for bar, val, label in zip(bars, values, ["B people", "B tonnes"]):
    plt.text(bar.get_x() + bar.get_width()/2, val/2, 
             f"{val:.2f} {label}", 
             ha='center', va='center', fontsize=13, fontweight='bold', color="white")

# Title
plt.title("Global Hunger vs Food Waste", fontsize=18, fontweight="bold", pad=15)

# Clean style (remove spines & ticks)
ax = plt.gca()
ax.spines["top"].set_visible(False)
ax.spines["right"].set_visible(False)
ax.spines["left"].set_visible(False)
ax.spines["bottom"].set_visible(False)
ax.tick_params(left=False, bottom=False, labelbottom=True)

# Hide y-axis
plt.yticks([])

plt.show()
