import{j as w}from"./jsx-runtime-u17CrQMm.js";import{C as _}from"./Combobox-BN6amHJm.js";import{F as A}from"./FieldHolder-Uw2ud699.js";import{d as E}from"./describedBy-C2HmAjFO.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./classNames-CN4lTu6a.js";import"./useMergedRef-CNYubuiX.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./linkContext-CKChiqLA.js";import"./children-PbX_wwCM.js";import"./StatusMessage-DaBFm7mM.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./Text-DrCnfOFi.js";import"./i18n-gcXbswCU.js";import"./focusable-A9QzpVbx.js";import"./Tag-C7ayMYPO.js";import"./icons-C4GFF_io.js";import"./ErrorText-D80LWAnd.js";import"./FieldHolderParts-lsjlDX1u.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./Tip-Cfd5AjTX.js";import"./Popover-BTfaFA1g.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-RvR-AcGZ.js";const{expect:R,fn:L}=__STORYBOOK_MODULE_TEST__,r=[{value:"Page",label:"Page"},{value:"BlogPage",label:"Blog"},{value:"ErrorPage",label:"Error page"},{value:"RedirectorPage",label:"Redirector page"},{value:"VirtualPage",label:"Virtual page"},{value:"UserDefinedForm",label:"User defined form",disabled:!0}],de={title:"Combobox",component:_,tags:["autodocs"],parameters:{docs:{description:{component:"Stories that show the open list open it in the canvas."}}},args:{id:"Form_EditForm_ClassName",options:r,placeholder:"Choose a page type",isOptionDisabled:e=>!!e.disabled,onChange:L()}},B=({error:e,...a})=>{const t=a.id??"combobox";return w.jsx(A,{id:t,holderId:`${t}_Holder`,label:"Page type",error:e,labelId:`${t}_Label`,children:w.jsx(_,{...a,"aria-labelledby":`${t}_Label`,"aria-invalid":e?!0:void 0,"aria-describedby":E({id:t,error:e})})})},o=e=>w.jsx(B,{...e}),s=async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("combobox")),await e.findByRole("listbox")},n={render:o},l={args:{defaultValue:r[1]},render:o},p={args:{defaultValue:r[1]},render:o,play:async({canvas:e,userEvent:a})=>{await a.click(e.getByRole("combobox")),await e.findByRole("listbox"),await R(e.getByRole("status")).toHaveTextContent("6 results available")}},i={render:o,play:async({canvas:e,userEvent:a})=>{await a.type(e.getByRole("combobox"),"page"),await e.findByRole("listbox")}},c={args:{noOptionsMessage:e=>`No page type matches "${e}"`},render:o,play:async({canvas:e,userEvent:a})=>{await a.type(e.getByRole("combobox"),"zzz")}},d={args:{clearable:!0,defaultValue:r[0]},render:o},u={args:{multiple:!0,clearable:!0,defaultValue:[r[0],r[3]],placeholder:"Choose page types"},render:o},m={args:{multiple:!0,defaultValue:[r[0],r[3]],placeholder:"Choose page types"},render:o,play:s},g={args:{searchable:!1,defaultValue:r[0]},render:o,play:s},T=e=>new Promise(a=>{setTimeout(()=>a(r.filter(t=>t.label.toLowerCase().includes(e.toLowerCase()))),300)}),y={args:{options:void 0,loadOptions:T},render:o,play:s},b={args:{loading:!0},render:o,play:s},C={args:{disabled:!0,defaultValue:r[0]},render:o},h={args:{readOnly:!0,defaultValue:r[0]},render:o},S={args:{required:!0},render:e=>w.jsx(B,{...e,error:"Choose a page type"}),play:async({canvas:e})=>{await R(e.getByRole("combobox")).toBeInvalid(),await R(e.getByRole("combobox")).toHaveAccessibleDescription("Choose a page type")}},v={args:{options:[{value:"long",label:"A page type with a very long name that runs past the width of the control and the list"},...r],defaultValue:{value:"long",label:"A page type with a very long name that runs past the width of the control and the list"}},render:o,play:s},M=[{value:"admin",label:"ADMIN"},{value:"assets",label:"CMS_ACCESS_CMSMain.CMS_ACCESS_AssetAdmin"},{value:"module-section",label:"CMS_ACCESS_SilverStripe\\Admin\\Tests\\Client\\ModuleRegistryTest\\ModuleSectionWithAVeryLongClassNameThatRunsPastTheWidthOfTheList"},{value:"security",label:"CMS_ACCESS_SecurityAdmin"},{value:"campaigns",label:"CMS_ACCESS_CampaignAdmin"},{value:"reports",label:"CMS_ACCESS_ReportAdmin"},{value:"all",label:"CMS_ACCESS_LeftAndMain.CMS_ACCESS_CMSMain.CMS_ACCESS_AssetAdmin.CMS_ACCESS_SecurityAdmin.CMS_ACCESS_ReportAdmin"}],f={args:{options:M,placeholder:"Choose a permission"},render:o,play:async({canvas:e,userEvent:a})=>{await a.type(e.getByRole("combobox"),"admin"),await e.findByRole("listbox")}},x={args:{onCreate:()=>{},placeholder:"Choose or type a new page type"},render:o,play:async({canvas:e,userEvent:a})=>{await a.type(e.getByRole("combobox"),"Landing"),await e.findByRole("option",{name:'Create "Landing"'})}},ue=["Default","WithValue","Open","Filtered","NoOptions","Clearable","Multiple","MultipleOpen","NotSearchable","LoadOptions","Loading","Disabled","ReadOnly","Invalid","LongText","LongUnbrokenValues","Creatable"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: pageTypes[0]
  },
  render
}`,...C.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    defaultValue: pageTypes[0]
  },
  render
}`,...h.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    options: permissionCodes,
    placeholder: 'Choose a permission'
  },
  render,
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.type(canvas.getByRole('combobox'), 'admin');
    await canvas.findByRole('listbox');
  }
}`,...f.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}};export{d as Clearable,x as Creatable,n as Default,C as Disabled,i as Filtered,S as Invalid,y as LoadOptions,b as Loading,v as LongText,f as LongUnbrokenValues,u as Multiple,m as MultipleOpen,c as NoOptions,g as NotSearchable,p as Open,h as ReadOnly,l as WithValue,ue as __namedExportsOrder,de as default};
