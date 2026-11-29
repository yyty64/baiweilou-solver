const { test } = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../data/data.min.json");
const { createEvaluator } = require("../engine.js");

function scoreChef(chefId, equip, trained = []) {
    const chefs = [
        { chefId, equip, ambers: [] },
        ...trained.map((id) => ({ chefId: id, ultimate: true, ambers: [] })),
    ];
    const dishes = [{ name: "测试菜", amount: 100, technique: "Bake", requiredSkill: 1 }];
    const evaluator = createEvaluator(catalog, { chefs }, { dishes }, {});
    return evaluator.score([evaluator.chefs[0]]);
}

test("黑小虎的百分比计入金斩骨刀，加完全队基修后得到最终技法", () => {
    // 三位场外厨师各提供全技法 +2。黑小虎的切为 (130 + 100) × 1.2 + 6。
    const result = scoreChef(2205, 7, [120, 234, 285]);
    assert.deepEqual(result.skills, [162, 474, 162, 6, 6, 282]);
});

test("招财的百分比厨具按个人技法向上取整", () => {
    // 炸、蒸、切均为 (227 + 75) × 1.2 = 362.4。
    const result = scoreChef(1974, 238);
    assert.deepEqual(result.skills, [90, 90, 363, 363, 635, 363]);
});
