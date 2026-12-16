import{w as c,G as b}from"./chrome-Ng0dxQ0J.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-8EX0xr4S.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./linkContext-DwcoPIVT.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-CONU9bBV.js";import"./relogin-BmkD8zsl.js";import"./Dialog-BlvTE7mi.js";import"./Alert-CcVeVKbw.js";import"./NoticeShell-Dnx5W24n.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./children-C88kILqT.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./tabStripRuleContext-DtnmPvmy.js";import"./formSchema-KvSQrg4n.js";import"./fieldProps-ChYhALkl.js";import"./Toast-BYxfT-sO.js";import"./useMergedRef-Sq_-37Z2.js";import"./LiteralField-ByeNqWcM.js";import"./Literal-CVdPwyWB.js";import"./FieldHolderParts-BcMHbRsv.js";import"./actionIcons-Dryi3mvj.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./Link-BCdmpf_v.js";import"./Tag-B4ZYehlf.js";import"./TabStrip-ALnV2Nc1.js";import"./InvalidMark-RZXAb6dB.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-A-71um4s.js";import"./useLoadingDelay-PT1Kteh6.js";import"./StatusMessage-BeQ29ZGG.js";import"./FormMessages-CbK693F7.js";import"./Group-D9gpIs2C.js";import"./ChoiceMenu-CuebbtbM.js";import"./Popover-DolNIVHu.js";import"./SearchField-7MyBOxfD.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-Cp1xEhTt.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-B1nOA26F.js";import"./ErrorText-DNvNbdv_.js";import"./HtmlReadonlyField-pVUpdADS.js";import"./FieldHolder-BLXIj-E4.js";import"./Tip-BXVMoWm1.js";import"./ServerHtmlField-DT8MXLka.js";import"./ChromeFormAction-BRMETlf8.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-D3-Eg4Id.js";import"./MoneyField-C7LWYUuX.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-K7U-3W3d.js";import"./TabItem-DYnJav9I.js";import"./Textarea-DXrhbx71.js";import"./TextInput-qQUueTPz.js";import"./NumberField-Dy0D9UeA.js";import"./HiddenField-Lj7Gyqbr.js";import"./DateField-Coj2h5au.js";import"./TimeField-CTM79Yew.js";import"./DatetimeField-BIOUg63b.js";import"./CheckboxField-CLQDBI8C.js";import"./Checkbox-CAlaWl19.js";import"./SingleSelectField-COLQQNA0.js";import"./Select-BHaZkZBY.js";import"./OptionsetField-BeIhZxeA.js";import"./RadioGroup-BvBMRqrz.js";import"./ChoiceGroup-5Jpcq3BG.js";import"./CheckboxSetField-Bd73Gfqk.js";import"./CheckboxGroup-DFMDKOn2.js";import"./PermissionCheckboxSetField-lvpa6uA7.js";import"./ListboxField-BqhRP68e.js";import"./Combobox-izfdn-13.js";import"./ReadonlyField-BGVOF9o5.js";import"./LookupField-ChlPCmxf.js";import"./HeaderField-BkxiZKA3.js";import"./LabelField-7leslTFX.js";import"./StandaloneLabel-BEns2Uyj.js";import"./CompositeField-DZi2LOjk.js";import"./FieldGroup-DlUIBUWe.js";import"./ToggleCompositeField-n1L-UCO_.js";import"./Disclosure-D0lEnyrY.js";import"./Tabs-C3P0LAJQ.js";import"./MenuField-BMPnn-p5.js";import"./DataTable-CQC8iMqW.js";import"./Card-CbEmIYHW.js";import"./Pagination-DUdCe2lT.js";import"./TagList-G0JEw7xf.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-CeiLP6Ad.js";/* empty css               */const o="admin/bamboos/EditForm/field/Bamboos/rows",l=["Silverstripe","Alphonse Karr","Golden Goddess","Fernleaf","Tiny Fern","Riviereorum"],a={grid:{name:"Bamboos",title:null,modelClass:"Bamboo",pluralName:"Bamboos",readonly:!1,layout:"table",links:{self:o}},columns:[{name:"Name",title:"Name",sortable:!0,actions:!1,cell:null},{name:"Habit",title:"Habit",sortable:!1,actions:!1,cell:null}],rows:l.map((n,p)=>({id:p+1,title:n,cells:{Name:{value:n},Habit:{value:p%3===2?"Running":"Clumping"}},actions:[]})),sort:[{field:"Name",direction:"asc"}],filter:{searchField:"Name",schemaUrl:null,placeholder:"Search Bamboos",values:{},active:!1,fields:[]},pagination:{page:1,pageSize:20,totalCount:l.length,totalPages:1},bulkActions:[],slots:{"buttons-before-left":[{component:"GridField.AddNewButton",props:{label:"Add Bamboo",url:"admin/bamboos/EditForm/field/Bamboos/item/new"}}]},emptyText:"No bamboos"},m={id:"Form_EditForm_Ships",name:"Bamboos",title:"Bamboos",data:{rowsUrl:o,toolbar:"control"}},dr={title:"Chrome/Grid/GridField",component:b,decorators:[c],parameters:{layout:"fullscreen",chrome:{responses:{[o]:{body:a}}},docs:{description:{component:"The GridField grid over its rows endpoint. Until the first rows arrive it renders its toolbar band, hidden and as tall as the toolbar kind in `data.toolbar`, above placeholder rows, so the table does not move when the rows arrive."}}},args:{field:m,value:void 0,onChange:()=>{},onBlur:()=>{},submitting:!1,renderFields:()=>null,autofill:()=>{}}},s={},r={parameters:{chrome:{responses:{[o]:{body:a,delay:2e3}}}}},t={parameters:{chrome:{responses:{[o]:{body:a,delay:1/0}}}}},e={args:{field:{...m,data:{rowsUrl:o,toolbar:"button"}}},parameters:{chrome:{responses:{[o]:{body:{...a,filter:null},delay:2e3}}}}},d="admin/bamboos/EditForm/field/BareBamboos/rows",i={args:{field:{...m,data:{rowsUrl:d,toolbar:"none"}}},parameters:{chrome:{responses:{[d]:{body:{...a,filter:null,slots:{}},delay:2e3}}}}},cr=["Default","SlowFirstLoad","FirstLoad","ButtonToolbar","NoToolbar"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [rowsUrl]: {
          body: payload,
          delay: 2000
        }
      }
    }
  }
}`,...r.parameters?.docs?.source},description:{story:"The rows arrive after two seconds.",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [rowsUrl]: {
          body: payload,
          delay: Infinity
        }
      }
    }
  }
}`,...t.parameters?.docs?.source},description:{story:"The rows never arrive.",...t.parameters?.docs?.description}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    field: {
      ...field,
      data: {
        rowsUrl,
        toolbar: 'button'
      }
    }
  },
  parameters: {
    chrome: {
      responses: {
        [rowsUrl]: {
          body: {
            ...payload,
            filter: null
          },
          delay: 2000
        }
      }
    }
  }
}`,...e.parameters?.docs?.source},description:{story:"A grid with only the add button in its toolbar. The rows arrive after two seconds.",...e.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    field: {
      ...field,
      data: {
        rowsUrl: bareRowsUrl,
        toolbar: 'none'
      }
    }
  },
  parameters: {
    chrome: {
      responses: {
        [bareRowsUrl]: {
          body: {
            ...payload,
            filter: null,
            slots: {}
          },
          delay: 2000
        }
      }
    }
  }
}`,...i.parameters?.docs?.source},description:{story:"A grid with nothing in its toolbar, which renders no toolbar band. The rows arrive after two seconds.",...i.parameters?.docs?.description}}};export{e as ButtonToolbar,s as Default,t as FirstLoad,i as NoToolbar,r as SlowFirstLoad,cr as __namedExportsOrder,dr as default};
