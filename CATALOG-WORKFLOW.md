# Locanex 产品上架流程

## 进度

Professional Power Tools Catalog.pdf 共 40 页，封面算 PDF 第 1 页。第 2–40 页共 116 个有独立型号的产品，最后一款 DPX-ACBAG.8。第 21 页底部是附件示意，未将其拆成无型号的独立产品。保留网站原有 3 款和原链接，合计 119 款。第 19 页保留目录的 PX-BL18.4 和 PX-BL18.5 前缀。DPX-BAG18.4 的 125 mm 规格中英文不一致，标为需确认。

## 供电和包装

- 使用 supply 区分 cordless、rated、pack、charger、adapter、corded 和 storage。仅 cordless 提供裸机和带电池询价。图中出现电池不代表标准包装含电池。标注容量的工具单列 rated，电池包单列 pack。
- 产品通用属性在 src/product-specs.js 中维护，品类独有参数放在 details。列表、搜索和详情表读取这些属性。增加品类时检查桌面和手机菜单，避免将全量分类塞入固定页脚。
- 询价网址可带 ?kit=tool-only 或 ?kit=with-battery。选项进入 WhatsApp 预填文案及下载文件的 batteryPackage 字段。没有默认库存或随货承诺。
- 同一页含多个型号、附件或多视角时，生成图前优先按单品裁取 PDF 参考区。尤其核对充电座数量、刀片朝向、握柄和开关位置。不同款不共用首图。
- 使用 python scripts/check-alpha.py 检查重复图片、缺失透明通道和边缘裁切。脚本依赖 OpenCV 和 NumPy。运行 node scripts/check-catalog.mjs 校验记录与文件的一一对应。

## 每批操作

1. 在项目根目录运行下列命令。脚本依赖 PyMuPDF，输出在 reports/catalogue，原始目录和临时图不随网站发布。

       python scripts/catalog-pages.py "../../drill test/Professional Power Tools Catalog.pdf" 5 9

2. 按页面从上到下核对同一行的图与中英文参数。先查 src/products.json 的 manufacturerModel，再查无型号旧品的夹头、扭矩、转速、电池底座和外形。重复款只补资料，保留原 ID 和链接。记录 source.file、page、position，跨列版面用 top-left 等唯一位置。参数冲突先标记待核对，不补猜测值。
3. 用型号小写、标点换短横线作为新 ID。按类型填写英文 name、category、description、imageAlt。普通钻归 Cordless Drills，冲击钻归 Impact Drills，电池归 Batteries，角磨机归 Angle Grinders。不要建立空分类。电池优先 voltage、capacity，角磨机优先 discDiameter、speed、power，不能给所有品类套扭矩。仅录入目录明示的规格。新字段在 src/product-specs.js 登记单位和英文标题，并检查 highlights。分类总览在 src/ProductArchive.jsx 自动生成。
4. 对照该行原图单独生成高清透明产品图，保留相机角度、外形、通风孔、输出端和电池座，去掉注释、底色与投影。对照原件复核，深灰、白、黄色背景检查轮廓。明显错配就重做。AI 图在 imageStatus 以 AI 开头，触发详情页示意图提示。转码保留透明通道，使用 public/media/<id>.webp。

       ffmpeg -i input.png -c:v libwebp -quality 91 -compression_level 5 public/media/dpx-cd12-3.webp

5. 将新记录追加到 src/products.json，保留前 3 款首页精选的顺序。以 DPX-BID12.5 为冲击钻录入示例。分类、数量、列表、详情、搜索和询盘按数据生成，无需逐页复制。执行以下检查。

       node scripts/check-catalog.mjs
       npm run audit:content
       npm test
       npm run build

6. 浏览器打开 /product/、各分类及按型号搜索的结果。逐款核对大图、参数表、询盘主题与型号。抽查手机端、轮播、翻页和横向溢出。电脑端首页两款工具已左移屏宽 5%，不改黑圆 Logo。检查通过后按本次授权范围推送，核验 Vercel 线上页面和图片。交付当批预览、异常项和下一条位置。
