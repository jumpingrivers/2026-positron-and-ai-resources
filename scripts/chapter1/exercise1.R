library("tidyverse")

happiness = read_csv("data/2019.csv", show_col_types = FALSE)

ggplot(happiness, aes(x = `GDP per capita`, y = Score)) +
  geom_point()
