import type { CodeTab } from "@/components/pages/code-tabs";

/*
 * The three files follow the product: a capability modelled on
 * docs/howto/add-capability.md, an excerpt of what `AgentSpec.to_yaml()` writes
 * for this agent (spec_version 13, empty defaults left out), and the run call
 * from docs/api.md.
 */
export const FILES: readonly CodeTab[] = [
  {
    name: "weather.py",
    caption: "A capability is typed Python: the tool’s docstring is the prompt the model reads, the config is a validated model the console draws as a form, and scopes decide who may use it.",
    code: `async def current_weather(city: str) -> Forecast:
    """Get the current weather for a city.

    Use this when an answer depends on today's conditions
    rather than a seasonal average.
    """
    return await weather_api.current(city)


class WeatherConfig(BaseModel):
    units: Literal["metric", "imperial"] = Field(
        default="metric",
        description="metric for °C and km/h, imperial for °F and mph.",
    )


@register(
    id="weather",                   # stable in every published spec
    name="Weather",
    description="Read current conditions instead of assuming them.",
    config_schema=WeatherConfig,    # the settings form, validated at publish
    scopes=("weather:read",),       # what a role or an API key needs
)
def build(ctx: CapabilityBuildContext) -> Weather:
    return Weather(config=WeatherConfig.model_validate(ctx.config))`,
  },
  {
    name: "finance-analyst.yaml",
    caption: "Every published agent is a versioned spec. Export it, keep it in your own repository, review changes in a pull request.",
    code: `spec_version: 13
name: Finance Analyst
description: Spend, revenue and invoices, charted.
instructions: Answer questions about spend, revenue and invoices. Turn a spreadsheet into a chart and
  a short finding.
capabilities:
- id: knowledge
  approval: default
  enabled: true
- id: charts
  approval: default
  enabled: true
- id: artifacts
  approval: required
  enabled: true
budget:
  monthly_usd: 40.0
# … defaults, collections, skills, MCP servers and notifications`,
  },
  {
    name: "run.sh",
    caption: "Any published agent is an endpoint. A run returns its id, the output, the status, the tokens and the cost.",
    code: `curl -X POST "$BASE/api/v1/agents/$AGENT_ID/run" \\
  -H "Authorization: Bearer $AGENTICOS_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"prompt": "How do I rotate a provider key?"}'

# A call without conversation_id opens a new conversation
# and returns its id; send it back to continue.`,
  },
];
