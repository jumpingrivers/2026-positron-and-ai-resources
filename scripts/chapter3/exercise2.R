rolling_summary = function(x, window = 3) {
  n = length(x)
  out = rep(NA_real_, n)
  for (i in seq_len(n)) {
    if (i >= window) {
      out[i] = mean(x[(i - window + 1):i])
    }
  }
  out
}

