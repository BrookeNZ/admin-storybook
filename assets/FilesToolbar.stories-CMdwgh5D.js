import{j as r}from"./jsx-runtime-u17CrQMm.js";import{r as m}from"./iframe-BMSGWWAs.js";import{M as l}from"./index-BM1WJyXx.js";import{F as c}from"./fieldLayoutContext-HKAJgvuD.js";import{f as d}from"./layout-BfCUzZLa.js";import{F as n}from"./FilesToolbar-BRzAZGXo.js";import"./preload-helper-PPVm8Dsz.js";import"./index-4PFykRhX.js";import"./index-BiNFVYSA.js";import"./api-Da8G00wZ.js";import"./i18n-gcXbswCU.js";import"./FilesIcon-2hxVDPmk.js";import"./classNames-CN4lTu6a.js";import"./Toolbar-McXa1XMa.js";import"./Stack-CsRQMg7M.js";import"./Button-BzBhpIhy.js";import"./ButtonBase-XbwE5GbE.js";import"./linkContext-DH6KS2Y1.js";import"./children-Em_hUl7o.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-CL3YO5Ka.js";import"./icons-VwmzGSJJ.js";import"./Icon-7mP_XtHC.js";import"./ChoiceMenu-B9-OvJEi.js";import"./Popover-DgB9ut_9.js";import"./SearchField-BCxRv_AE.js";import"./FieldHolderParts-NJwfit9o.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./useMergedRef-DqgUDf9q.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-C5hzaDO8.js";const u=o=>{const[i,p]=m.useState(o.sort);return r.jsx(n,{...o,sort:i,onSort:p})},J={title:"Modules/Files/FilesToolbar",component:n,tags:["autodocs"],decorators:[o=>r.jsx(l,{children:r.jsx(c,{value:d,children:r.jsx(o,{})})})],parameters:{docs:{description:{component:"The row above a folder: inside a folder an up a level link, then Upload and Add a folder, then the gallery's sort menu and the toggle to the list view."}}},render:o=>r.jsx(u,{...o}),args:{view:"gallery",sort:"title",otherViewPath:"/assets/show/9?view=list",onSort:()=>{},onUpload:()=>{}}},t={},e={play:async({canvas:o,userEvent:i})=>{await i.click(o.getByRole("button",{name:"Sort: Title A-Z"}))}},s={args:{view:"list"}},a={args:{upLevel:{title:"Blog",to:"/assets/show/4"}}},K=["Gallery","SortOpen","List","InAFolder"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
