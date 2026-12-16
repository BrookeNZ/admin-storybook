import{j as f}from"./jsx-runtime-u17CrQMm.js";import{r as S}from"./iframe-C8qGOQkb.js";import{w as b,F as v,u as E}from"./chrome-BUtElm6q.js";import{s as y}from"./settingsForm.fixtures-BIRbIGHh.js";import"./preload-helper-PPVm8Dsz.js";import"./index-CpNXxGpP.js";import"./index-o_Btrrn7.js";import"./index-Cq2LYKIo.js";import"./linkContext-BAn7oA1h.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-Bv4UFHV5.js";import"./relogin-BmkD8zsl.js";import"./Dialog-g0xj2GYm.js";import"./Alert-B7dydkwP.js";import"./NoticeShell-8PlaAZIk.js";import"./IconButton-D5IScnHF.js";import"./ButtonBase-DE_0_B8d.js";import"./children-CyDQFUSg.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-97YzuFHW.js";import"./Icon-bMO0nthz.js";import"./iconSizeContext-DpSjd_9g.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-l-rIcLsm.js";import"./tabStripRuleContext-BClExlB5.js";import"./formSchema-xAptfZno.js";import"./fieldProps-Dd8k7295.js";import"./Toast-QuMk6mOY.js";import"./useMergedRef-BLjy9K40.js";import"./LiteralField-CEDEpVT_.js";import"./alertClasses-ACnMi_3E.js";import"./Literal-DFXY0jBY.js";import"./FieldHolderParts-CfmF0tuF.js";import"./actionIcons-uNAdk7li.js";import"./Button-C179wVUc.js";import"./IconLabel-gM4A6eQb.js";import"./Link-DmZ0zB8o.js";import"./Tag-BtD8fvVA.js";import"./TabStrip-DhPE_97u.js";import"./InvalidMark-9t_I6EaQ.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-CQ_QBDBG.js";import"./useLoadingDelay-C5psqCK1.js";import"./StatusMessage-hC5f1Jqd.js";import"./FormMessages-ClBAwzzy.js";import"./Group-CCFv1R5i.js";import"./ChoiceMenu-DO9Clfuc.js";import"./Popover-ChjoXklM.js";import"./SearchField-CzAeXezt.js";import"./AnchoredLayer-DCx9sor7.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-C_zaI39N.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-BIHwXSHM.js";import"./ErrorText-Bh-bebGL.js";import"./HtmlReadonlyField-nNbDvr8G.js";import"./FieldHolder-DhywJHfc.js";import"./Tip-8b4sS8DV.js";import"./ServerHtmlField-B0wxemVB.js";import"./ChromeFormAction-D4sqyjQf.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-6Jpz-w9H.js";import"./MoneyField-UkzNOUiP.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-3KS6pC1u.js";import"./TabItem-D3CmIUXK.js";import"./Textarea-Cj53E3vu.js";import"./TextInput-3rq6K-Sz.js";import"./NumberField-D2_krqrU.js";import"./HiddenField-DmD7jVrD.js";import"./DateField-DMQayfnL.js";import"./TimeField-DlfuqFQQ.js";import"./DatetimeField-CRf0NHTJ.js";import"./CheckboxField-BB0xGFSs.js";import"./Checkbox-HhqsQSN5.js";import"./SingleSelectField-uGVIBybD.js";import"./Select-BHBZp51t.js";import"./OptionsetField-DW_1pQgW.js";import"./RadioGroup-BS35M0pe.js";import"./ChoiceGroup-Dzi9hc-s.js";import"./CheckboxSetField-lnm_k0Zf.js";import"./CheckboxGroup-dKPmiVp5.js";import"./PermissionCheckboxSetField-D8L9mIBG.js";import"./ListboxField-CvNyPQF3.js";import"./Combobox-DWxPH5_R.js";import"./ReadonlyField-zWkfUM4x.js";import"./LookupField-CD-uAuX0.js";import"./HeaderField-CyA-Hb60.js";import"./LabelField-Bpq_qd2x.js";import"./StandaloneLabel-Cp1sBMjC.js";import"./CompositeField-CYcaGT9C.js";import"./FieldGroup-BEjFjb1D.js";import"./ToggleCompositeField-DEzqYKvg.js";import"./Disclosure-BrFN3hY5.js";import"./Tabs-6qMYPHSL.js";import"./MenuField-Djjabned.js";import"./DataTable-CBCncVPW.js";import"./Card-B7xKzQsN.js";import"./Pagination-DhKMv_wx.js";import"./TagList-CyZ_Vg9W.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-BmIKwnNQ.js";/* empty css               */const e=(r,t)=>({name:r,id:`Form_EditForm_${r}`,type:"text",schemaType:"String",component:null,holderId:`Form_EditForm_${r}_Holder`,title:r,readOnly:!1,disabled:!1,validation:[],data:[],...t}),c="admin/acme/schema/EditForm",w={id:c,schema:{name:"EditForm",id:"Form_EditForm",action:"admin/acme/EditForm/",method:"POST",attributes:{id:"Form_EditForm"},fields:[e("Options",{component:"PopoverField",schemaType:"Structural",title:"Options",children:[e("Code",{component:"Acme\\Forms\\CodeField",title:"Code",description:"Up to five characters"})]})],actions:[e("action_save",{type:"submit",schemaType:null,component:"FormAction",title:"Save",primary:!0})]},state:{id:"Form_EditForm",fields:[{name:"Code",id:"Form_EditForm_Code",value:"Too long",message:null,data:[]}],messages:[]}},h="admin/acme/schema/EditForm/3",F="admin/acme/EditForm/field/Members/rows",d={id:h,schema:{name:"EditForm",id:"Form_EditForm",action:"admin/acme/EditForm/",method:"POST",attributes:{id:"Form_EditForm"},fields:[e("Title",{title:"Team name"}),e("Members",{type:null,schemaType:"Custom",componentCandidates:["SilverStripe\\Forms\\GridField\\GridField","SilverStripe\\Forms\\FormField"],title:"Members",data:{rowsUrl:F,toolbar:"none",toolbarHeader:!0}}),e("Motto",{title:"Motto"})],actions:[e("action_save",{type:"submit",schemaType:null,component:"FormAction",title:"Save",primary:!0})]},state:{id:"Form_EditForm",fields:[{name:"Title",id:"Form_EditForm_Title",value:"Content team",message:null,data:[]},{name:"Motto",id:"Form_EditForm_Motto",value:"Kia kaha",message:null,data:[]}],messages:[]}},g=(r,t,l)=>({id:r,title:t,cells:{Name:{value:t},Email:{value:l}},actions:[]}),T={grid:{name:"Members",title:null,modelClass:"Member",pluralName:"Members",readonly:!1,layout:"table",links:{self:F}},columns:[{name:"Name",title:"Name",sortable:!1,actions:!1,cell:null},{name:"Email",title:"Email",sortable:!1,actions:!1,cell:null}],rows:[g(1,"Aroha Ngata","aroha@example.com"),g(2,"Ben Smith","ben@example.com")],sort:[],filter:null,pagination:null,bulkActions:[],slots:{},emptyText:"No members"},p="admin/acme/schema/EditForm/4",_={id:p,schema:{...d.schema,fields:[e("Title",{title:"Team name"}),e("Members",{type:null,schemaType:"Custom",componentCandidates:["SilverStripe\\Forms\\GridField\\GridField","SilverStripe\\Forms\\FormField"],title:"Members",fallback:{html:"<table><caption>Members</caption><tr><td>Aroha Ngata</td><td>aroha@example.com</td></tr></table>"}}),e("Spacer",{type:null,schemaType:"Structural",component:"LiteralField",title:null}),e("Motto",{title:"Motto"})]},state:{...d.state,id:p,fields:[...d.state.fields,{name:"Spacer",id:"Form_EditForm_Spacer",value:"<!-- Members are managed in the directory -->",message:null,data:[]}]}},u="admin/settings/schema/EditForm",_r={title:"Chrome/FormSchemaForm",component:v,decorators:[b],parameters:{layout:"fullscreen",chrome:{path:"/settings",responses:{[u]:{body:y,delay:1/0}}},docs:{description:{component:"A FormSchema form while its schema first loads. A page form draws placeholder fields and an action bar in its own shape; a headless form, in a dialog or a block row, draws only a status line. Either says it is loading once the wait passes 300 ms."}}},args:{schemaUrl:u}},s={},o={name:"Loading, answered after 2 s",parameters:{chrome:{path:"/settings",responses:{[u]:{body:y,delay:2e3}}}}},n={name:"Loading, headless",args:{headless:!0,inset:!0}},U=r=>{const t=E();return S.useEffect(()=>t.components.register("Acme\\Forms\\CodeField",t.components.get("TextField"),{validate:l=>String(l??"").length>5?"Five characters at most.":null}),[t]),f.jsx(v,{...r})},a={name:"Field validator, in a closed popover",args:{schemaUrl:c},parameters:{chrome:{path:"/acme",responses:{[c]:{body:w}}}},render:r=>f.jsx(U,{...r})},i={name:"Grid in a page form, full width",args:{schemaUrl:h},parameters:{chrome:{path:"/acme",responses:{[h]:{body:d},[F]:{body:T}}}}},m={name:"Grid as server HTML in a page form",args:{schemaUrl:p},parameters:{chrome:{path:"/acme",responses:{[p]:{body:_}}}}},Ur=["Loading","LoadingThenLoaded","LoadingHeadless","FieldValidator","GridFullWidth","GridServerHtml"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Loading, answered after 2 s',
  parameters: {
    chrome: {
      path: '/settings',
      responses: {
        [schemaUrl]: {
          body: settingsEditForm,
          delay: 2000
        }
      }
    }
  }
}`,...o.parameters?.docs?.source},description:{story:"The Settings form arrives after two seconds and replaces the placeholder.",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Loading, headless',
  args: {
    headless: true,
    inset: true
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Field validator, in a closed popover',
  args: {
    schemaUrl: validatedSchemaUrl
  },
  parameters: {
    chrome: {
      path: '/acme',
      responses: {
        [validatedSchemaUrl]: {
          body: validatedEditForm
        }
      }
    }
  },
  render: args => <ValidatedForm {...args} />
}`,...a.parameters?.docs?.source},description:{story:`A field registered with a validator, in a closed popover. Save refuses the stored value without a post: the popover
opens, and the field takes focus with the message under it.`,...a.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Grid in a page form, full width',
  args: {
    schemaUrl: gridSchemaUrl
  },
  parameters: {
    chrome: {
      path: '/acme',
      responses: {
        [gridSchemaUrl]: {
          body: gridEditForm
        },
        [gridRowsUrl]: {
          body: gridRows
        }
      }
    }
  }
}`,...i.parameters?.docs?.source},description:{story:`A page form draws a rule under each top-level field. The grid draws no form rule under it, because it ends on its
own line, edge to edge.`,...i.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Grid as server HTML in a page form',
  args: {
    schemaUrl: serverHtmlGridSchemaUrl
  },
  parameters: {
    chrome: {
      path: '/acme',
      responses: {
        [serverHtmlGridSchemaUrl]: {
          body: serverHtmlGridEditForm
        }
      }
    }
  }
}`,...m.parameters?.docs?.source},description:{story:"A grid with no rows endpoint renders as server HTML and keeps the rule of the form. A literal that holds only a comment takes none.",...m.parameters?.docs?.description}}};export{a as FieldValidator,i as GridFullWidth,m as GridServerHtml,s as Loading,n as LoadingHeadless,o as LoadingThenLoaded,Ur as __namedExportsOrder,_r as default};
