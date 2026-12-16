import{j as c}from"./jsx-runtime-u17CrQMm.js";import{F as p}from"./fieldStory-CILLuz9x.js";import{C as u}from"./CheckboxField-D909kxYt.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-KvSQrg4n.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-CGSlqa2h.js";import"./fieldProps-ChYhALkl.js";import"./Textarea-UfF6e7NO.js";import"./FieldHolder-BAIccFL0.js";import"./ErrorText-C1kFiAgr.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./FieldHolderParts-C-CmIEvP.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-D0LzvzIX.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./linkContext-BFPddLzg.js";import"./children-DQhJ7wpc.js";import"./Popover-DtVf0UuB.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-vi8BseNf.js";import"./useMergedRef-BlCVbb33.js";import"./AnchoredLayer-6FJVHbS0.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-ibR_00l6.js";import"./Checkbox-DSJxByT2.js";const{expect:l}=__STORYBOOK_MODULE_TEST__,Z={title:"Chrome/Fields/CheckboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `CheckboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:i=>c.jsx(p,{component:u,...i})},m="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",e={args:{name:"ShowInMenus",title:"Show in menus?",value:0}},r={args:{name:"ShowInMenus",title:"Show in menus?",value:1}},t={args:{name:"ShowInSearch",title:"Show in search?",value:1,description:"Lists the page in the site search results"}},o={args:{name:"Terms",title:"I accept the terms",value:0,error:"Accept the terms to continue"}},n={args:{name:"ShowInMenus",title:"Show in menus?",value:1,disabled:!0}},a={args:{name:"ShowInMenus",title:m,value:1,description:m}},s={args:{name:"ShowInMenus",title:"Show in menus?",value:0,validation:{required:!0}},play:async({canvas:i})=>{await l(i.getByRole("checkbox")).toBeRequired()}},$=["Default","Checked","WithDescription","Invalid","Disabled","LongText","Required"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Terms',
    title: 'I accept the terms',
    value: 0,
    error: 'Accept the terms to continue'
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInMenus',
    title: 'Show in menus?',
    value: 1,
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'ShowInMenus',
    title: longText,
    value: 1,
    description: longText
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};export{r as Checked,e as Default,n as Disabled,o as Invalid,a as LongText,s as Required,t as WithDescription,$ as __namedExportsOrder,Z as default};
