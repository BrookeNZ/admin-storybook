import{j as l}from"./jsx-runtime-u17CrQMm.js";import{F as m}from"./fieldStory-DEnOgTqR.js";import{O as d}from"./OptionsetField-CFsvIa4p.js";import"./iframe-DttwC-UU.js";import"./preload-helper-PPVm8Dsz.js";import"./formSchema-xAptfZno.js";import"./i18n-gcXbswCU.js";import"./relogin-BmkD8zsl.js";import"./TabItem-BYoTlm-X.js";import"./fieldProps-DyLbL8hW.js";import"./Textarea-CdW-swxJ.js";import"./FieldHolder-rZWvDZX7.js";import"./ErrorText-Df6ODFER.js";import"./classNames-CN4lTu6a.js";import"./Text-DrCnfOFi.js";import"./icons-B-MB8jhI.js";import"./Icon-CexA2mI7.js";import"./iconSizeContext-BuR99xQB.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./fieldLayoutContext-DAHDVJin.js";import"./FieldHolderParts-DNxcW067.js";import"./Heading-33s2IbqJ.js";import"./Tip-DcSM75h-.js";import"./IconButton-Cb_w2dgu.js";import"./ButtonBase-BG_A8ldD.js";import"./linkContext-A2A3d-RT.js";import"./children-PqTsRWE8.js";import"./Popover-BNspI00w.js";import"./Button-skf6KGAv.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-D-q73R60.js";import"./useMergedRef-CPIhMyKO.js";import"./AnchoredLayer-Q7oerUGa.js";import"./index-xlO9x2kp.js";import"./index-D_ka9Hme.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-1I2xxCMA.js";import"./RadioGroup-KL0d2srp.js";import"./ChoiceGroup-Dj94VaGU.js";const{expect:c}=__STORYBOOK_MODULE_TEST__,$={title:"Chrome/Fields/OptionsetField",tags:["autodocs"],parameters:{chromeSheets:!1,docs:{description:{component:"The `OptionsetField` adapter, rendered from a `FormField` built from the story args."}}},args:{name:"Title",title:"Page name",readOnly:!1,disabled:!1},render:e=>l.jsx(m,{component:d,...e})},p="Our guides to growing clumping and running bamboo in small city gardens, and how to reach the team that writes them",a=[{value:"Anyone",label:"Anyone"},{value:"LoggedInUsers",label:"Logged-in users"},{value:"OnlyTheseUsers",label:"Only these groups (choose from list)"},{value:"Inherit",label:"Inherit from parent page",disabled:!0}],o={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"Anyone"}},r={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"Anyone",description:"Applies to the draft and live site"}},t={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"",error:"Choose who can view this page"},play:async({canvas:e})=>{await c(e.getByRole("radiogroup")).toBeInvalid(),await c(e.getByRole("radiogroup")).toHaveAccessibleDescription("Choose who can view this page")}},n={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"Anyone",disabled:!0}},s={args:{name:"CanViewType",title:p,source:[{value:"long",label:p},...a],value:"long",description:p}},i={args:{name:"CanViewType",title:"Who can view this page?",source:a,value:"",validation:{required:!0}},play:async({canvas:e})=>{await c(e.getByRole("radiogroup")).toBeRequired()}},ee=["Default","WithDescription","Invalid","Disabled","LongText","Required"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: 'Anyone'
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: 'Anyone',
    description: 'Applies to the draft and live site'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: '',
    error: 'Choose who can view this page'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('radiogroup')).toBeInvalid();
    await expect(canvas.getByRole('radiogroup')).toHaveAccessibleDescription('Choose who can view this page');
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: 'Anyone',
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: longText,
    source: [{
      value: 'long',
      label: longText
    }, ...access],
    value: 'long',
    description: longText
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'CanViewType',
    title: 'Who can view this page?',
    source: access,
    value: '',
    validation: {
      required: true
    }
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('radiogroup')).toBeRequired();
  }
}`,...i.parameters?.docs?.source}}};export{o as Default,n as Disabled,t as Invalid,s as LongText,i as Required,r as WithDescription,ee as __namedExportsOrder,$ as default};
