import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-CE24dKuq.js";import{M as l}from"./index-ByweVtnW.js";import{F as c}from"./fieldLayoutContext-sbvHYxYV.js";import{f as d}from"./layout-BfCUzZLa.js";import{F as n}from"./FilesToolbar-Ct8h5iyq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./api-oQ7GTtMI.js";import"./i18n-gcXbswCU.js";import"./FilesIcon-2hxVDPmk.js";import"./classNames-CN4lTu6a.js";import"./Toolbar-B3KlUtGe.js";import"./Stack-CsRQMg7M.js";import"./Button-BinR433a.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CEAqKKiq.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./ChoiceMenu-CDwo3Uuo.js";import"./Popover-BTfaFA1g.js";import"./SearchField-RvR-AcGZ.js";import"./FieldHolderParts-lsjlDX1u.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./useMergedRef-CNYubuiX.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-D6KpP9Cu.js";const u=o=>{const[i,p]=m.useState(o.sort);return r.jsx(n,{...o,sort:i,onSort:p})},J={title:"Modules/Files/FilesToolbar",component:n,tags:["autodocs"],decorators:[o=>r.jsx(l,{children:r.jsx(c,{value:d,children:r.jsx(o,{})})})],parameters:{docs:{description:{component:"The row above a folder: inside a folder an up a level link, then Upload and Add a folder, then the gallery's sort menu and the toggle to the list view."}}},render:o=>r.jsx(u,{...o}),args:{view:"gallery",sort:"title",otherViewPath:"/assets/show/9?view=list",onSort:()=>{},onUpload:()=>{}}},t={},e={play:async({canvas:o,userEvent:i})=>{await i.click(o.getByRole("button",{name:"Sort: Title A-Z"}))}},s={args:{view:"list"}},a={args:{upLevel:{title:"Blog",to:"/assets/show/4"}}},K=["Gallery","SortOpen","List","InAFolder"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('button', {
      name: 'Sort: Title A-Z'
    }));
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    view: 'list'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    upLevel: {
      title: 'Blog',
      to: '/assets/show/4'
    }
  }
}`,...a.parameters?.docs?.source}}};export{t as Gallery,a as InAFolder,s as List,e as SortOpen,K as __namedExportsOrder,J as default};
