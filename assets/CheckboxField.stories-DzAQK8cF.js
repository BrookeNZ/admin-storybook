import{j as c}from"./jsx-runtime-u17CrQMm.js";import{F as p}from"./fieldStory-DlpAUV58.js";import{C as u}from"./CheckboxField-DgN0CIbQ.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-DbRMGKDU.js";import"./i18n-gcXbswCU.js";import"./TabItem-Ym3CGwx-.js";import"./fieldProps-COVwCESZ.js";import"./Textarea-gZx1Lwxu.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";import"./Checkbox-DsoKok2e.js";const{expect:l}=__STORYBOOK_MODULE_TEST__,H={title:"Chrome/Fields/CheckboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `CheckboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:i=>c.jsx(p,{component:u,...i})},m="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",e={args:{name:"ShowInMenus",title:"Show in menus?",value:0}},r={args:{name:"ShowInMenus",title:"Show in menus?",value:1}},t={args:{name:"ShowInSearch",title:"Show in search?",value:1,description:"Lists the page in the site search results"}},n={args:{name:"Terms",title:"I accept the terms",value:0,error:"Accept the terms to continue"}},a={args:{name:"ShowInMenus",title:"Show in menus?",value:1,disabled:!0}},o={args:{name:"ShowInMenus",title:m,value:1,description:m}},s={args:{name:"ShowInMenus",title:"Show in menus?",value:0,validation:{required:!0}},play:async({canvas:i})=>{await l(i.getByRole("checkbox")).toBeRequired()}},J=["Default","Checked","WithDescription","Invalid","Disabled","LongText","Required"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInMenus',
    title: 'Show in menus?',
    value: 0
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInMenus',
    title: 'Show in menus?',
    value: 1
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInSearch',
    title: 'Show in search?',
    value: 1,
    description: 'Lists the page in the site search results'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Terms',
    title: 'I accept the terms',
    value: 0,
    error: 'Accept the terms to continue'
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInMenus',
    title: 'Show in menus?',
    value: 1,
    disabled: true
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInMenus',
    title: longText,
    value: 1,
    description: longText
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInMenus',
    title: 'Show in menus?',
    value: 0,
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('checkbox')).toBeRequired();
  }
}`,...s.parameters?.docs?.source}}};export{r as Checked,e as Default,a as Disabled,n as Invalid,o as LongText,s as Required,t as WithDescription,J as __namedExportsOrder,H as default};
