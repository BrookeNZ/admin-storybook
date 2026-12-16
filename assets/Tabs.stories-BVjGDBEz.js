import{j as n}from"./jsx-runtime-u17CrQMm.js";import{r as y}from"./iframe-DqrstsPW.js";import{F as v}from"./fieldLayoutContext-a6V7Npf-.js";import{C as E}from"./ChoiceMenu-CuebbtbM.js";import{R}from"./ReadonlyText-D3-Eg4Id.js";import{S as x}from"./Stack-CsRQMg7M.js";import{T as u}from"./Tabs-C3P0LAJQ.js";import{H}from"./heldControls-DdmDAXaz.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-CdgXuAB5.js";import"./ButtonBase-BUwrTxLR.js";import"./linkContext-DwcoPIVT.js";import"./children-C88kILqT.js";import"./IconLabel-gM4A6eQb.js";import"./iconSizeContext-DGmnkSTz.js";import"./classNames-CN4lTu6a.js";import"./Popover-DolNIVHu.js";import"./SearchField-7MyBOxfD.js";import"./FieldHolderParts-BcMHbRsv.js";import"./Heading-33s2IbqJ.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./i18n-gcXbswCU.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./useMergedRef-Sq_-37Z2.js";import"./Text-DrCnfOFi.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./FieldHolder-BLXIj-E4.js";import"./ErrorText-DNvNbdv_.js";import"./Tip-BXVMoWm1.js";import"./IconButton-CgSPqa1b.js";import"./focusable-A9QzpVbx.js";import"./TabStrip-ALnV2Nc1.js";import"./tabStripRuleContext-DtnmPvmy.js";import"./InvalidMark-RZXAb6dB.js";import"./Checkbox-CAlaWl19.js";import"./plainControl-Dgog9as3.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-qQUueTPz.js";const{expect:c}=__STORYBOOK_MODULE_TEST__,g={Form_EditForm_Main:[{name:"Title",label:"Page name"},{name:"MenuTitle",label:"Navigation label"}],Form_EditForm_Dependent:[{name:"DependentFilter",label:"Filter"}],Form_EditForm_Settings:[{name:"URLSegment",label:"URL segment"}],Form_EditForm_Metadata:[{name:"MetaTitle",label:"Meta title"}],Form_EditForm_History:[{name:"Versions",label:"Versions"}],Form_EditForm_Reports:[{name:"Report",label:"Report"}]},_=e=>({value:t})=>(e[t]??[]).map(({name:r,label:b,readOnly:F})=>F?n.jsx(R,{id:`Form_EditForm_${r}`,holderId:`Form_EditForm_${r}_Holder`,label:b,value:"2 November 2026, 10:15am"},r):n.jsx(H,{name:r,label:b},r)),ce={title:"Tabs",component:u,tags:["autodocs"],parameters:{docs:{description:{component:"A tab strip over one panel for each tab. `renderPanel` renders the content of each panel."}}},args:{id:"Form_EditForm_Root",items:[],renderPanel:_(g)},decorators:[e=>n.jsx(v,{value:{inset:"md"},children:n.jsx(e,{})})]},a=[{value:"Form_EditForm_Main",label:"Main content"},{value:"Form_EditForm_Dependent",label:"Dependent pages"},{value:"Form_EditForm_Settings",label:"Settings"}],s={args:{items:a}},i={args:{items:a},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("tab",{name:"Main content"})),await t.keyboard("{ArrowRight}"),await c(e.getByRole("tab",{name:"Dependent pages"})).toHaveFocus()}},m={args:{items:[a[0],{value:"Form_EditForm_History",label:"History"}],renderPanel:_({...g,Form_EditForm_History:[{name:"Created",label:"Created",readOnly:!0},{name:"LastEdited",label:"Last edited",readOnly:!0}]})},play:async({canvas:e,userEvent:t})=>{await c(e.getByRole("tabpanel",{name:"Main content"})).not.toHaveAttribute("tabindex"),await t.click(e.getByRole("tab",{name:"History"})),await c(e.getByRole("tabpanel",{name:"History"})).toHaveAttribute("tabindex","0")}},l={args:{items:[...a,{value:"Form_EditForm_Metadata",label:"Search engine metadata and social sharing"},{value:"Form_EditForm_History",label:"History"},{value:"Form_EditForm_Reports",label:"Broken links and reports"}]}},d={args:{items:[a[0],a[1],{...a[2],invalid:!0}]},play:async({canvas:e})=>{await c(e.getByRole("tab",{name:"Settings (Has validation errors)"})).toBeVisible()}},p={args:{items:[a[0]]}},S=e=>{const[t,r]=y.useState(e.items[0]?.value??"");return n.jsxs(x,{spacing:3,wrap:!1,children:[n.jsx(E,{id:"Form_EditForm_Tabs",title:"Tabs",options:e.items,value:t,onChange:r,checkedTone:"accent",align:"start"}),n.jsx(u,{...e,value:t,onChange:r,strip:!1})]})},o={args:{items:a},render:e=>n.jsx(S,{...e})},be=["Default","Keyboard","ReadOnlyPanel","LongText","InvalidTab","SingleTab","NoStrip"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    items: tabs
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    items: tabs
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await userEvent.click(canvas.getByRole('tab', {
      name: 'Main content'
    }));
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('tab', {
      name: 'Dependent pages'
    })).toHaveFocus();
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    items: [tabs[0], {
      value: 'Form_EditForm_History',
      label: 'History'
    }],
    renderPanel: panelsOf({
      ...panelFields,
      Form_EditForm_History: [{
        name: 'Created',
        label: 'Created',
        readOnly: true
      }, {
        name: 'LastEdited',
        label: 'Last edited',
        readOnly: true
      }]
    })
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(canvas.getByRole('tabpanel', {
      name: 'Main content'
    })).not.toHaveAttribute('tabindex');
    await userEvent.click(canvas.getByRole('tab', {
      name: 'History'
    }));
    await expect(canvas.getByRole('tabpanel', {
      name: 'History'
    })).toHaveAttribute('tabindex', '0');
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    items: [...tabs, {
      value: 'Form_EditForm_Metadata',
      label: 'Search engine metadata and social sharing'
    }, {
      value: 'Form_EditForm_History',
      label: 'History'
    }, {
      value: 'Form_EditForm_Reports',
      label: 'Broken links and reports'
    }]
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: [tabs[0], tabs[1], {
      ...tabs[2],
      invalid: true
    }]
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByRole('tab', {
      name: 'Settings (Has validation errors)'
    })).toBeVisible();
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [tabs[0]]
  }
}`,...p.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: tabs
  },
  render: args => <MenuControlledTabs {...args} />
}`,...o.parameters?.docs?.source},description:{story:"A set with no strip of its own. A menu outside the set offers the tabs, as the menu of a block row does.",...o.parameters?.docs?.description}}};export{s as Default,d as InvalidTab,i as Keyboard,l as LongText,o as NoStrip,m as ReadOnlyPanel,p as SingleTab,be as __namedExportsOrder,ce as default};
