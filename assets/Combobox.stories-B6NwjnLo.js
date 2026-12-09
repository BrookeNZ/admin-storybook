import{j as C}from"./jsx-runtime-u17CrQMm.js";import{C as R}from"./Combobox-gylq5Cqd.js";import{F as O}from"./FieldHolder-BJ80imA6.js";import{d as T}from"./describedBy-C2HmAjFO.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredLayer-CYGeHMQx.js";import"./classNames-CN4lTu6a.js";import"./useMergedRef-D6PAcVzm.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./i18n-gcXbswCU.js";import"./Tag-_NvjgZSh.js";import"./icons-DOjFVvtC.js";import"./iconSizeContext-dDnTHWTD.js";import"./ErrorText-BN8P-Ppc.js";import"./FieldHolderParts-BFI2loQa.js";import"./fieldLayoutContext-Cmi6fAri.js";import"./Tip-DgPJQkQZ.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";const{expect:B,fn:V}=__STORYBOOK_MODULE_TEST__,o=[{value:"Page",label:"Page"},{value:"BlogPage",label:"Blog"},{value:"ErrorPage",label:"Error page"},{value:"RedirectorPage",label:"Redirector page"},{value:"VirtualPage",label:"Virtual page"},{value:"UserDefinedForm",label:"User defined form",disabled:!0}],re={title:"Combobox",component:R,tags:["autodocs"],parameters:{docs:{description:{component:"Stories that show the open list open it in the canvas."}}},args:{id:"Form_EditForm_ClassName",options:o,placeholder:"Choose a page type",isOptionDisabled:e=>!!e.disabled,onChange:V()}},L=({error:e,...r})=>{const t=r.id??"combobox";return C.jsx(O,{id:t,holderId:`${t}_Holder`,label:"Page type",error:e,labelId:`${t}_Label`,children:C.jsx(R,{...r,"aria-labelledby":`${t}_Label`,"aria-invalid":e?!0:void 0,"aria-describedby":T({id:t,error:e})})})},a=e=>C.jsx(L,{...e}),s=async({canvas:e,userEvent:r})=>{await r.click(e.getByRole("combobox")),await e.findByRole("listbox")},n={render:a},l={args:{defaultValue:o[1]},render:a},p={args:{defaultValue:o[1]},render:a,play:async({canvas:e,userEvent:r})=>{await r.click(e.getByRole("combobox")),await e.findByRole("listbox"),await B(e.getByRole("status")).toHaveTextContent("6 results available")}},i={render:a,play:async({canvas:e,userEvent:r})=>{await r.type(e.getByRole("combobox"),"page"),await e.findByRole("listbox")}},c={args:{noOptionsMessage:e=>`No page type matches "${e}"`},render:a,play:async({canvas:e,userEvent:r})=>{await r.type(e.getByRole("combobox"),"zzz")}},d={args:{clearable:!0,defaultValue:o[0]},render:a},u={args:{multiple:!0,clearable:!0,defaultValue:[o[0],o[3]],placeholder:"Choose page types"},render:a},m={args:{multiple:!0,defaultValue:[o[0],o[3]],placeholder:"Choose page types"},render:a,play:s},g={args:{searchable:!1,defaultValue:o[0]},render:a,play:s},S=e=>new Promise(r=>{setTimeout(()=>r(o.filter(t=>t.label.toLowerCase().includes(e.toLowerCase()))),300)}),y={args:{options:void 0,loadOptions:S},render:a,play:s},b={args:{loading:!0},render:a,play:s},h={args:{disabled:!0,defaultValue:o[0]},render:a},v={args:{readOnly:!0,defaultValue:o[0]},render:a},f={args:{required:!0},render:e=>C.jsx(L,{...e,error:"Choose a page type"}),play:async({canvas:e})=>{await B(e.getByRole("combobox")).toBeInvalid(),await B(e.getByRole("combobox")).toHaveAccessibleDescription("Choose a page type")}},x={args:{options:[{value:"long",label:"A page type with a very long name that runs past the width of the control and the list"},...o],defaultValue:{value:"long",label:"A page type with a very long name that runs past the width of the control and the list"}},render:a,play:s},w={args:{onCreate:()=>{},placeholder:"Choose or type a new page type"},render:a,play:async({canvas:e,userEvent:r})=>{await r.type(e.getByRole("combobox"),"Landing"),await e.findByRole("option",{name:'Create "Landing"'})}},oe=["Default","WithValue","Open","Filtered","NoOptions","Clearable","Multiple","MultipleOpen","NotSearchable","LoadOptions","Loading","Disabled","ReadOnly","Invalid","LongText","Creatable"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render
}`,...n.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: pageTypes[1]
  },
  render
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: pageTypes[1]
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('combobox'));
    await canvas.findByRole('listbox');
    await expect(canvas.getByRole('status')).toHaveTextContent('6 results available');
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole('combobox'), 'page');
    await canvas.findByRole('listbox');
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    noOptionsMessage: (text: string) => \`No page type matches "\${text}"\`
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole('combobox'), 'zzz');
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    clearable: true,
    defaultValue: pageTypes[0]
  },
  render
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    clearable: true,
    defaultValue: [pageTypes[0], pageTypes[3]],
    placeholder: 'Choose page types'
  },
  render
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    defaultValue: [pageTypes[0], pageTypes[3]],
    placeholder: 'Choose page types'
  },
  render,
  play: openList
}`,...m.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    searchable: false,
    defaultValue: pageTypes[0]
  },
  render,
  play: openList
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    options: undefined,
    loadOptions: loadPageTypes
  },
  render,
  play: openList
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  },
  render,
  play: openList
}`,...b.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: pageTypes[0]
  },
  render
}`,...h.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: pageTypes[0]
  },
  render
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    required: true
  },
  render: args => <LabelledCombobox {...args} error="Choose a page type" />,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('combobox')).toBeInvalid();
    await expect(canvas.getByRole('combobox')).toHaveAccessibleDescription('Choose a page type');
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    options: [{
      value: 'long',
      label: 'A page type with a very long name that runs past the width of the control and the list'
    }, ...pageTypes],
    defaultValue: {
      value: 'long',
      label: 'A page type with a very long name that runs past the width of the control and the list'
    }
  },
  render,
  play: openList
}`,...x.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    onCreate: () => undefined,
    placeholder: 'Choose or type a new page type'
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole('combobox'), 'Landing');
    await canvas.findByRole('option', {
      name: 'Create "Landing"'
    });
  }
}`,...w.parameters?.docs?.source}}};export{d as Clearable,w as Creatable,n as Default,h as Disabled,i as Filtered,f as Invalid,y as LoadOptions,b as Loading,x as LongText,u as Multiple,m as MultipleOpen,c as NoOptions,g as NotSearchable,p as Open,v as ReadOnly,l as WithValue,oe as __namedExportsOrder,re as default};
