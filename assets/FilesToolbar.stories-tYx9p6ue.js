import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-C8qGOQkb.js";import{M as l}from"./index-CpNXxGpP.js";import{F as c}from"./fieldLayoutContext-l-rIcLsm.js";import{f as d}from"./layout-BfCUzZLa.js";import{F as n}from"./FilesToolbar-DR-OMBsh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./api-Da8G00wZ.js";import"./i18n-gcXbswCU.js";import"./FilesIcon-2hxVDPmk.js";import"./classNames-CN4lTu6a.js";import"./Toolbar-McXa1XMa.js";import"./Stack-CsRQMg7M.js";import"./Button-C179wVUc.js";import"./ButtonBase-DE_0_B8d.js";import"./linkContext-BAn7oA1h.js";import"./children-CyDQFUSg.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DpSjd_9g.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./ChoiceMenu-DO9Clfuc.js";import"./Popover-ChjoXklM.js";import"./SearchField-CzAeXezt.js";import"./FieldHolderParts-CfmF0tuF.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./useMergedRef-BLjy9K40.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-DCx9sor7.js";const u=o=>{const[i,p]=m.useState(o.sort);return r.jsx(n,{...o,sort:i,onSort:p})},J={title:"Modules/Files/FilesToolbar",component:n,tags:["autodocs"],decorators:[o=>r.jsx(l,{children:r.jsx(c,{value:d,children:r.jsx(o,{})})})],parameters:{docs:{description:{component:"The row above a folder: inside a folder an up a level link, then Upload and Add a folder, then the gallery's sort menu and the toggle to the list view."}}},render:o=>r.jsx(u,{...o}),args:{view:"gallery",sort:"title",otherViewPath:"/assets/show/9?view=list",onSort:()=>{},onUpload:()=>{}}},t={},e={play:async({canvas:o,userEvent:i})=>{await i.click(o.getByRole("button",{name:"Sort: Title A-Z"}))}},s={args:{view:"list"}},a={args:{upLevel:{title:"Blog",to:"/assets/show/4"}}},K=["Gallery","SortOpen","List","InAFolder"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
