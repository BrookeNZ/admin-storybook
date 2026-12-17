import{j as c}from"./jsx-runtime-u17CrQMm.js";import{F as p}from"./fieldStory-DEnOgTqR.js";import{C as u}from"./CheckboxField-BxacB04K.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BYoTlm-X.js";import"./fieldProps-DyLbL8hW.js";import"./Textarea-CdW-swxJ.js";import"./FieldHolder-rZWvDZX7.js";import"./ErrorText-Df6ODFER.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-DAHDVJin.js";import"./FieldHolderParts-DNxcW067.js";import"./Heading-33s2IbqJ.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-D-q73R60.js";import"./useMergedRef-CPIhMyKO.js";import"./AnchoredLayer-Q7oerUGa.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-1I2xxCMA.js";import"./Checkbox-Do1gfYqf.js";const{expect:l}=__STORYBOOK_MODULE_TEST__,Z={title:"Chrome/Fields/CheckboxField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `CheckboxField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:i=>c.jsx(p,{component:u,...i})},m="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",e={args:{name:"ShowInMenus",title:"Show in menus?",value:0}},r={args:{name:"ShowInMenus",title:"Show in menus?",value:1}},t={args:{name:"ShowInSearch",title:"Show in search?",value:1,description:"Lists the page in the site search results"}},o={args:{name:"Terms",title:"I accept the terms",value:0,error:"Accept the terms to continue"}},n={args:{name:"ShowInMenus",title:"Show in menus?",value:1,disabled:!0}},a={args:{name:"ShowInMenus",title:m,value:1,description:m}},s={args:{name:"ShowInMenus",title:"Show in menus?",value:0,validation:{required:!0}},play:async({canvas:i})=>{await l(i.getByRole("checkbox")).toBeRequired()}},$=["Default","Checked","WithDescription","Invalid","Disabled","LongText","Required"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
