import { readFileSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const { chromium } = await import("playwright").catch(
  () => import(process.env.LAB_PLAYWRIGHT || "playwright"),
);
const home = process.env.DSH_HOME;
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({
  locale: "zh-CN",
  viewport: { width: 1400, height: 900 },
});
p.setDefaultTimeout(5000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const text = (t) => p.getByText(t, { exact: true }).first();
const click = (t) => text(t).click();
const shot = async (name) => {
  mkdirSync("demo", { recursive: true });
  await p.screenshot({ path: `demo/${name}.png`, animations: "disabled" });
};
try {
  const url = readFileSync(home + "/log", "utf8").match(/dsh web: (\S+)/)[1];
  await p.goto(url, { waitUntil: "domcontentloaded" });
  await click("继续");
  await text("便签").waitFor();
  await click("便签");
  const add = async (placeholder, value) => {
    await p.getByPlaceholder("项目名称（可选）").fill("SVG 编辑器");
    await p.getByPlaceholder(placeholder).fill(value);
    await click("添加");
    await text(value).waitFor();
  };
  assert.ok(await text("添加").isDisabled());
  await p.getByTitle("标星置顶").first().click();
  await add("输入 Markdown 便签内容……", "用命令模式管理撤销和重做。");
  await click("任务");
  await add("输入项目待办任务……", "测试矩形绘制");
  await add("输入项目待办任务……", "检查中文文件名导入");
  await click("未完成 2");
  await p.getByLabel("标记任务完成").first().click();
  await click("未完成 1");
  await p.getByText(/已完成（1）/).first().waitFor();
  await shot("board");
  await click("已标星 1");
  await text("用命令模式管理撤销和重做。").waitFor();
  assert.equal(await p.getByLabel("标记任务完成").count(), 0);
  await click("清除筛选");
  await p.getByPlaceholder("搜索便签与任务……").fill("SVG 编辑器");
  await text("测试矩形绘制").waitFor();
  await text("检查中文文件名导入").waitFor();
  await p.getByPlaceholder("搜索便签与任务……").fill("不存在的关键词");
  await text("没有符合当前筛选条件的内容。").waitFor();
  await click("清除筛选");
  await p.getByText(/已完成（1）/).first().waitFor();
  await click("↓ CSV");
  const download = p.waitForEvent("download");
  await click("导出全部");
  assert.match(readFileSync(await (await download).path(), "utf8"), /测试矩形绘制/);
  await p.getByLabel("设置", { exact: true }).last().click();
  await click("← 返回");
  await p.reload({ waitUntil: "domcontentloaded" });
  await click("便签");
  await text("用命令模式管理撤销和重做。").waitFor();
  await p.getByText(/已完成（1）/).first().waitFor();
  assert.deepEqual(errors, []);
  console.log("PASS Chrome + dsh");
} catch (e) {
  console.log(errors, (await p.locator("body").innerText()).slice(-550));
  await p.screenshot({ path: "/tmp/labfail.png" });
  throw e;
} finally {
  await b.close();
}
