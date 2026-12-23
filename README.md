# 国科大雁栖湖校区 · 校园漫游 04

[打开 3D 漫游](https://junewhj.github.io/yanqi-campus-3d/?v=4)

北京怀柔，中国科学院大学雁栖湖校区。非官方独立建模，展示西区钟楼、图书馆、教一楼及广场，并通过国科大桥连至东区体育中心与礼堂附近。仅覆盖部分区域。桥头、铜钟、植被、夜景、建筑背面与未核实细部均含示意性设计，不适合作为测绘资料或实地导航。

- 俯瞰时拖动旋转，滚轮或双指缩放，点下方地标进入步行。
- 步行用 WASD 或屏幕方向键。拖动环视，Shift 加速。
- 「细看建筑」可切换 13 个近景。「日间」「夕照」「蓝调」可改变光线。无 WebGL 2 时使用可缩放的示意地图。

## 本版开放的室内空间

点左侧「进入室内」可抵达图书馆阅览区、教一楼教室或学生礼堂。可原路步行出门，或点「走出」回到门外。从下方「图书馆」「教一楼」出发直行可以进门。礼堂入口在西侧台阶上。

[校方开馆十周年报道](https://news.ucas.ac.cn/ywsd/69eee57710204005a53d8c034120db65.htm)介绍了雁栖馆二层大厅和阅览空间。三个室内场景的门洞、动线、陈设、投影、灯光均为独立示意设计。未开放其余建筑内部及楼层。行人、座椅、自行车、停车和花木为氛围布置，不对应实际人物和实时活动。近看草坪时显示立体草叶和小花。系统设置减少动态效果后行人会静止。

## 外部参考

参考[校方平面图与部分全景](https://onestop.ucas.edu.cn/home/xymap/2/)、[设计院图文](https://www.archina.com/index.php?a=show&g=Works&id=157711&m=index)、[国科大新闻网对桥长的记载](https://news.ucas.ac.cn/qcsb/e924cf2c77984ec5a41713c651b67f87.htm)。场景以米为单位，桥长采用校方报道的 160 米，其余尺寸以图示轮廓和照片比例估计。未使用校方原图作贴图，[中科院三维重建项目](https://3dv.ac.cn/project/overview/)未见该校区模型公开下载与复用授权，未使用其模型。圆章为简化绘制。

网页直接加载本地 campus.js。main.js 和 world.js 为未压缩源码。使用 Three.js 0.170.0，许可见 THREE-LICENSE.txt。

```sh
npm install --no-save three@0.170.0 esbuild@0.28.2
npx esbuild main.js --bundle --minify --legal-comments=inline --outfile=campus.js
```
