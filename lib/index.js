import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "国债收益率";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "treasury_yield",
    description: "国债收益率：按参数精确计算，返回详细结果。",
    parameters: {"face":{"type":"number","description":"面值（元），默认100"},"price":{"type":"number","required":true,"description":"买入价（元）"},"years":{"type":"number","required":true,"description":"剩余年限"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const r2 = (x) => Math.round(x * 100) / 100;
  const face = Number(a.face || 100), price = Number(a.price), years = Number(a.years);
  const ytm = (face - price) / price / years * 100;
  const profit = r2((face - price) / face * 100);
  return { output: { face, price, years, annual_yield_pct: r2(ytm), total_profit_pct: profit, note: "到期收益率(简化)=（面值-买入价）/买入价/年限。记账式国债到期按面值兑付。" } };
})(args),
  }));
}

export { apply, inject, name };
