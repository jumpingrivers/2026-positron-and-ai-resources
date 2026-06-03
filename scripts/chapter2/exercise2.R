library(tidyverse)

happiness <- read_csv(here::here("data", "2019.csv"), show_col_types = FALSE)

# Top 10 happiest countries
top_10 <- happiness |>
  arrange(desc(Score)) |>
  head(10)

# Scatterplot of generosity vs happiness score for the top 10
ggplot(top_10, aes(x = Generosity, y = Happiness_Score)) +
  geom_point(size = 3, colour = "steelblue") +
  geom_text(aes(label = `Country or region`), nudge_y = 0.02, size = 3) +
  labs(
    title = "Generosity vs Happiness: Top 10 Countries (2019)",
    x = "Generosity",
    y = "Happiness score"
  ) +
  theme_minimal()
