# 水浒杀 · 梁山夜战

[进入游戏](https://tongyuting84.github.io/shuihu-sha/)

从 15 位水浒人物中选一位，与 4 名电脑对手同桌对战。可选身份模式或五人混战。手机建议横屏游玩。

- 点击人物查看技能，再点「开战」。
- 点击头像或装备栏查看详情。打开战报可以暂停结算。
- 点击右上角的倍速切换出牌速度，在「声画」中调整音效和语音。

游戏在浏览器中运行，不需要登录。对局进度不会跨设备同步。

## 本地运行

在仓库根目录运行 `python3 -m http.server 8000`，然后打开 [本地游戏](http://localhost:8000/)。

使用 Node.js 执行 `node build.cjs`，即可在上级目录生成包含卡图和声音的 `水浒杀-单机版.html`，离线也能打开。

## 测试

```sh
node test.cjs
node identity-test.cjs
node ui-test.cjs
```
