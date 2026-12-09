import{j as l}from"./jsx-runtime-u17CrQMm.js";import{F}from"./fieldLayoutContext-Cmi6fAri.js";import{R as g}from"./ReadonlyText-BC50p06p.js";import{T as y}from"./Tabs-Vzt4phQM.js";import{H as u}from"./heldControls-C-bH_iCP.js";import"./iframe-Bp4XEeWu.js";import"./preload-helper-PPVm8Dsz.js";import"./FieldHolder-BJ80imA6.js";import"./ErrorText-BN8P-Ppc.js";import"./classNames-CN4lTu6a.js";import"./FieldHolderParts-BFI2loQa.js";import"./iconSizeContext-dDnTHWTD.js";import"./Tip-DgPJQkQZ.js";import"./i18n-gcXbswCU.js";import"./IconButton-VbyQpYoj.js";import"./ButtonBase-DJJsj7qL.js";import"./linkContext-CBN41KYV.js";import"./Popover-atSrjHpU.js";import"./index-BExr629c.js";import"./index-BvLRJjRC.js";import"./Button-DHgBO9qn.js";import"./IconLabel-gM4A6eQb.js";import"./SearchField-BdDCoEBa.js";import"./useMergedRef-D6PAcVzm.js";import"./icons-DOjFVvtC.js";import"./AnchoredLayer-CYGeHMQx.js";import"./TabStrip-BOIRvcyk.js";import"./Checkbox-DsoKok2e.js";import"./plainControl-CP5nF_3K.js";import"./describedBy-C2HmAjFO.js";import"./TextInput-BSTOLBcP.js";const{expect:d}=__STORYBOOK_MODULE_TEST__,c={Form_EditForm_Main:[{name:"Title",label:"Page name"},{name:"MenuTitle",label:"Navigation label"}],Form_EditForm_Dependent:[{name:"DependentFilter",label:"Filter"}],Form_EditForm_Settings:[{name:"URLSegment",label:"URL segment"}],Form_EditForm_Metadata:[{name:"MetaTitle",label:"Meta title"}],Form_EditForm_History:[{name:"Versions",label:"Versions"}],Form_EditForm_Reports:[{name:"Report",label:"Report"}]},b=e=>({id:t})=>(e[t]??[]).map(({name:a,label:p,readOnly:_})=>_?l.jsx(g,{id:`Form_EditForm_${a}`,holderId:`Form_EditForm_${a}_Holder`,label:p,value:"2 November 2026, 10:15am"},a):l.jsx(u,{name:a,label:p},a)),Q={title:"Tabs",component:y,tags:["autodocs"],parameters:{docs:{description:{component:"A tab strip over one panel for each tab. `renderPanel` renders the content of each panel."}}},args:{id:"Form_EditForm_Root",tabs:[],renderPanel:b(c)},decorators:[e=>l.jsx(F,{value:{inset:"md"},children:l.jsx(e,{})})]},r=[{id:"Form_EditForm_Main",label:"Main content"},{id:"Form_EditForm_Dependent",label:"Dependent pages"},{id:"Form_EditForm_Settings",label:"Settings"}],n={args:{tabs:r}},o={args:{tabs:r},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole("tab",{name:"Main content"})),await t.keyboard("{ArrowRight}"),await d(e.getByRole("tab",{name:"Dependent pages"})).toHaveFocus()}},s={args:{tabs:[r[0],{id:"Form_EditForm_History",label:"History"}],renderPanel:b({...c,Form_EditForm_History:[{name:"Created",label:"Created",readOnly:!0},{name:"LastEdited",label:"Last edited",readOnly:!0}]})},play:async({canvas:e,userEvent:t})=>{await d(e.getByRole("tabpanel",{name:"Main content"})).not.toHaveAttribute("tabindex"),await t.click(e.getByRole("tab",{name:"History"})),await d(e.getByRole("tabpanel",{name:"History"})).toHaveAttribute("tabindex","0")}},i={args:{tabs:[...r,{id:"Form_EditForm_Metadata",label:"Search engine metadata and social sharing"},{id:"Form_EditForm_History",label:"History"},{id:"Form_EditForm_Reports",label:"Broken links and reports"}]}},m={args:{tabs:[r[0]]}},W=["Default","Keyboard","ReadOnlyPanel","LongText","SingleTab"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    tabs
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    tabs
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
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [tabs[0], {
      id: 'Form_EditForm_History',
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
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [...tabs, {
      id: 'Form_EditForm_Metadata',
      label: 'Search engine metadata and social sharing'
    }, {
      id: 'Form_EditForm_History',
      label: 'History'
    }, {
      id: 'Form_EditForm_Reports',
      label: 'Broken links and reports'
    }]
  }
}`,...i.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [tabs[0]]
  }
}`,...m.parameters?.docs?.source}}};export{n as Default,o as Keyboard,i as LongText,s as ReadOnlyPanel,m as SingleTab,W as __namedExportsOrder,Q as default};
