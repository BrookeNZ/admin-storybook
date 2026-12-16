import{w as c,G as b}from"./chrome-S--DKb5-.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-Bv7oeH7y.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DU4edMo8.js";import"./index-IBAMV9e5.js";import"./index-wN9iwnVt.js";import"./linkContext-BFPddLzg.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-BjD_AmPD.js";import"./relogin-BmkD8zsl.js";import"./Dialog-Byt-WXj_.js";import"./Alert-z0IWrGxb.js";import"./NoticeShell-FQcRfId9.js";import"./IconButton-CHk2k8N2.js";import"./ButtonBase-DbspBz-y.js";import"./children-DQhJ7wpc.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-BiFyY8KX.js";import"./Icon-6TeTkeb-.js";import"./iconSizeContext-VsZGM_cU.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-BBKhhnUz.js";import"./tabStripRuleContext-KvgOWLDZ.js";import"./formSchema-KvSQrg4n.js";import"./fieldProps-ChYhALkl.js";import"./Toast-C4io3LSE.js";import"./useMergedRef-BlCVbb33.js";import"./LiteralField-Ajnh_DUP.js";import"./Literal-BYfcLRCq.js";import"./FieldHolderParts-C-CmIEvP.js";import"./actionIcons-d9Wd7fe4.js";import"./Button-CbTCdts7.js";import"./IconLabel-gM4A6eQb.js";import"./Link-CvrPQqmT.js";import"./Tag-Dg57dC5C.js";import"./TabStrip-CzV4-E7z.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-BgoBV4uC.js";import"./useLoadingDelay-BQ6DdXvN.js";import"./StatusMessage-Cuqhf2Ri.js";import"./FormMessages-DVl46KEA.js";import"./Group-CWcEbdzH.js";import"./ChoiceMenu-CAaQbG_6.js";import"./Popover-DtVf0UuB.js";import"./SearchField-vi8BseNf.js";import"./AnchoredLayer-6FJVHbS0.js";import"./Toolbar-B3KlUtGe.js";import"./SessionEndedMessage-CLcPJ21Z.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-Deo-84vv.js";import"./ErrorText-C1kFiAgr.js";import"./HtmlReadonlyField-BgH-l-YM.js";import"./FieldHolder-BAIccFL0.js";import"./Tip-D0LzvzIX.js";import"./ServerHtmlField-C9hY68FO.js";import"./ChromeFormAction-KwhFX7ds.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-DE8aVL_a.js";import"./MoneyField-C5fkhUC6.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-CkcpzzoT.js";import"./TabItem-CGSlqa2h.js";import"./Textarea-UfF6e7NO.js";import"./TextInput-ibR_00l6.js";import"./NumberField-DNZlRk35.js";import"./HiddenField-Lj7Gyqbr.js";import"./DateField-fjEXo6Cf.js";import"./TimeField-D-f1LGPP.js";import"./DatetimeField-CE2siXXQ.js";import"./CheckboxField-D909kxYt.js";import"./Checkbox-DSJxByT2.js";import"./SingleSelectField-DeRGlbvb.js";import"./Select-DYI2VFpG.js";import"./OptionsetField-CKJ0Mmjv.js";import"./RadioGroup-CkLQchz7.js";import"./ChoiceGroup-ZveSviQW.js";import"./CheckboxSetField-Cg0-voKe.js";import"./CheckboxGroup-DpDstR7c.js";import"./PermissionCheckboxSetField-CbKrZYSh.js";import"./ListboxField-BZczo1QD.js";import"./Combobox-mlv6ue2U.js";import"./ReadonlyField-SBtViE0Y.js";import"./LookupField-CneiIDb_.js";import"./HeaderField-C2FLRL9S.js";import"./LabelField-JgDGtjbr.js";import"./StandaloneLabel-D_z17y0x.js";import"./CompositeField-Be_N3bFe.js";import"./FieldGroup-sS2Gb3XJ.js";import"./ToggleCompositeField-VWPkuHzw.js";import"./Disclosure-DXBB3Y6S.js";import"./Tabs-CeTftb81.js";import"./MenuField-C1KO8Abt.js";import"./DataTable-0oeLGuCz.js";import"./Card-Bv4ZJpoj.js";import"./Pagination-CUmGKBnM.js";import"./TagList-DMKWNot_.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-DUZouAWU.js";/* empty css               */const o="admin/bamboos/EditForm/field/Bamboos/rows",l=["Silverstripe","Alphonse Karr","Golden Goddess","Fernleaf","Tiny Fern","Riviereorum"],a={grid:{name:"Bamboos",title:null,modelClass:"Bamboo",pluralName:"Bamboos",readonly:!1,layout:"table",links:{self:o}},columns:[{name:"Name",title:"Name",sortable:!0,actions:!1,cell:null},{name:"Habit",title:"Habit",sortable:!1,actions:!1,cell:null}],rows:l.map((n,p)=>({id:p+1,title:n,cells:{Name:{value:n},Habit:{value:p%3===2?"Running":"Clumping"}},actions:[]})),sort:[{field:"Name",direction:"asc"}],filter:{searchField:"Name",schemaUrl:null,placeholder:"Search Bamboos",values:{},active:!1,fields:[]},pagination:{page:1,pageSize:20,totalCount:l.length,totalPages:1},bulkActions:[],slots:{"buttons-before-left":[{component:"GridField.AddNewButton",props:{label:"Add Bamboo",url:"admin/bamboos/EditForm/field/Bamboos/item/new"}}]},emptyText:"No bamboos"},m={id:"Form_EditForm_Ships",name:"Bamboos",title:"Bamboos",data:{rowsUrl:o,toolbar:"control"}},lr={title:"Chrome/Grid/GridField",component:b,decorators:[c],parameters:{layout:"fullscreen",chrome:{responses:{[o]:{body:a}}},docs:{description:{component:"The GridField grid over its rows endpoint. Until the first rows arrive it renders its toolbar band, hidden and as tall as the toolbar kind in `data.toolbar`, above placeholder rows, so the table does not move when the rows arrive."}}},args:{field:m,value:void 0,onChange:()=>{},onBlur:()=>{},submitting:!1,renderFields:()=>null,autofill:()=>{}}},s={},r={parameters:{chrome:{responses:{[o]:{body:a,delay:2e3}}}}},t={parameters:{chrome:{responses:{[o]:{body:a,delay:1/0}}}}},e={args:{field:{...m,data:{rowsUrl:o,toolbar:"button"}}},parameters:{chrome:{responses:{[o]:{body:{...a,filter:null},delay:2e3}}}}},d="admin/bamboos/EditForm/field/BareBamboos/rows",i={args:{field:{...m,data:{rowsUrl:d,toolbar:"none"}}},parameters:{chrome:{responses:{[d]:{body:{...a,filter:null,slots:{}},delay:2e3}}}}},dr=["Default","SlowFirstLoad","FirstLoad","ButtonToolbar","NoToolbar"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source},description:{story:"A grid with nothing in its toolbar, which renders no toolbar band. The rows arrive after two seconds.",...i.parameters?.docs?.description}}};export{e as ButtonToolbar,s as Default,t as FirstLoad,i as NoToolbar,r as SlowFirstLoad,dr as __namedExportsOrder,lr as default};
