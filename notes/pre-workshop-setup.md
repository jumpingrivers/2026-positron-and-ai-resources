# Getting set up with Posit Assistant on Positron

During the workshop we will be using [Posit Assistant](https://posit-dev.github.io/assistant/), Posit's latest AI assistant, available on Positron. We ask you to set up Posit Assistant on your Positron installation before the conference to ensure a smooth experience on the day. 

## Enabling Posit Assistant

1. Using [Positron version 2026.06.0](https://positron.posit.co/download), enable Posit Assistant by searching for setting `assistant.enabled` and checking it. *Note: this version was released on 2026-06-01, so even if you installed Positron recently you may need to update.*
2. Restart Positron, and you should now see the Posit Assistant in the activity bar.

## Configuring a provider

To use Posit Assistant, you'll need to configure a model provider, for which we recommend using [Posit AI](https://posit.ai/home) - a managed service that gives you access to multiple LLMs through a single account via Positron and RStudio. However, other providers such as Anthropic and OpenAI can also be configured via API access, and you're welcome to use these during the workshop.

1. Start a Posit AI free trial (or paid plan if you wish) at [posit.ai/home](https://posit.ai/home) (optional)
2. Back in Positron, open Posit Assistant from the activity bar and click 'Help me set it up'.
3. Click the button to 'Configure LLM providers', then if using Posit AI, sign in via OAuth, otherwise configure an alternate provider.
4. You should now be ready to use Posit Assistant in Positron.

## R packages

Please install the following R packages before the workshop. You can run this in your R console:

```r
install.packages(c("tidyverse", "ggrepel", "gt", "here"))
```