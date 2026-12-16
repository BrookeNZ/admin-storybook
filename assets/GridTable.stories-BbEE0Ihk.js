import{w as F,a as g,s as w}from"./chrome-D8dgkyt5.js";import{GridTable as $}from"./GridTable-CL2jlc9U.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-CE24dKuq.js";import"./preload-helper-PPVm8Dsz.js";import"./index-ByweVtnW.js";import"./index-DxyHib6h.js";import"./index-B1isij-o.js";import"./linkContext-CKChiqLA.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-BCxSIFZf.js";import"./relogin-BmkD8zsl.js";import"./Dialog-CWnD6mHk.js";import"./Alert-RGAl7-Hk.js";import"./NoticeShell-Cbys2q40.js";import"./IconButton-BlRm007J.js";import"./ButtonBase-DpRutrWV.js";import"./children-PbX_wwCM.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-C4GFF_io.js";import"./Icon-Biz6ZUIZ.js";import"./iconSizeContext-CEAqKKiq.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-sbvHYxYV.js";import"./tabStripRuleContext-DwX1YvgE.js";import"./formSchema-KvSQrg4n.js";import"./fieldProps-ChYhALkl.js";import"./Toast-RAYrMC4c.js";import"./useMergedRef-CNYubuiX.js";import"./LiteralField-B8qwOJwM.js";import"./Literal-D4B4awFi.js";import"./FieldHolderParts-lsjlDX1u.js";import"./actionIcons-BtTjvhcc.js";import"./Button-BinR433a.js";import"./IconLabel-gM4A6eQb.js";import"./Link-BCf3MWYC.js";import"./Tag-C7ayMYPO.js";import"./TabStrip-CC28zYPA.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-CYxQaHOU.js";import"./useLoadingDelay-Dtu16O2Y.js";import"./StatusMessage-DaBFm7mM.js";import"./FormMessages-nM87Lb2y.js";import"./Group-D8ZwFFSG.js";import"./ChoiceMenu-CDwo3Uuo.js";import"./Popover-BTfaFA1g.js";import"./SearchField-RvR-AcGZ.js";import"./AnchoredLayer-D6KpP9Cu.js";import"./Toolbar-B3KlUtGe.js";import"./SessionEndedMessage-CHCHoTwB.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-kWcibxFb.js";import"./ErrorText-D80LWAnd.js";import"./HtmlReadonlyField-fPJJlg1E.js";import"./FieldHolder-Uw2ud699.js";import"./Tip-Cfd5AjTX.js";import"./ServerHtmlField-D6kRzXqT.js";import"./ChromeFormAction-BIwvDUpX.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-ArhP_G8b.js";import"./MoneyField-Dhx-fPEB.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-BVR8sfZ8.js";import"./TabItem-BCYR6jHJ.js";import"./Textarea-jW3hxIia.js";import"./TextInput-DOYmpj5P.js";import"./NumberField-CQ-GDAZy.js";import"./HiddenField-Lj7Gyqbr.js";import"./DateField-GjzG2-ct.js";import"./TimeField-CxiVU7Nr.js";import"./DatetimeField-C1tO2cjP.js";import"./CheckboxField-PvG349ig.js";import"./Checkbox-CQ6WlG8K.js";import"./SingleSelectField-BVCb3lnv.js";import"./Select-kpqlP0a4.js";import"./OptionsetField-Dqz3z21m.js";import"./RadioGroup-CojVNrDZ.js";import"./ChoiceGroup-jkaD9ATC.js";import"./CheckboxSetField-Drmbss38.js";import"./CheckboxGroup-ByfuCCqp.js";import"./PermissionCheckboxSetField-YE0WGVzG.js";import"./ListboxField-C5fiCWOZ.js";import"./Combobox-BN6amHJm.js";import"./ReadonlyField-CaRPMk_I.js";import"./LookupField-CmD94dD3.js";import"./HeaderField-uy5N_DaV.js";import"./LabelField-BDTRdY-7.js";import"./StandaloneLabel-DoK0OZTf.js";import"./CompositeField-2MgfRTP4.js";import"./FieldGroup-CTbyXlEv.js";import"./ToggleCompositeField-BgUzB5Sx.js";import"./Disclosure-BsK2U1mM.js";import"./Tabs-B1pwk3ZI.js";import"./MenuField-C4Heentu.js";import"./DataTable-DilVf-iC.js";import"./Card-CtoQpQTd.js";import"./Pagination-nhGzr_PR.js";import"./TagList-DO3YQ3nl.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-DKWrhjfh.js";/* empty css               */import"./useListLoading-Thn9X92X.js";import"./RowActions-CfusLhYn.js";import"./ActionMenu-D3cBAU86.js";import"./RecordRow-5mPQCBjC.js";import"./VersionedBadge-C4yuRHFS.js";const t="admin/taxonomy/EditForm/field/terms",h=`${t}/SearchForm/schema`,o=(e,s,S)=>({id:e,title:s,cells:{Name:{value:s},TypeName:{value:S}},actions:[{type:"link",name:"edit",title:"Edit",url:`${w()}${t}/item/${e}/edit`,icon:"edit"},{type:"action",name:"deleterecord",title:"Delete",method:"POST",url:`${t}/actions/deleterecord`,args:{RecordID:e},confirm:"Are you sure you want to delete this record?",icon:"trash"}]}),y={grid:{name:"terms",title:null,modelClass:"TaxonomyTerm",pluralName:"Taxonomy terms",readonly:!1,layout:"table",links:{self:`${t}/rows`}},columns:[{name:"Name",title:"Name",sortable:!0,actions:!1,cell:null},{name:"TypeName",title:"Type name",sortable:!0,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:[o(1,"Animals","Category"),o(2,"Birds","Category"),o(3,"Kea","Species"),o(4,"Tui","Species"),o(5,"Kiwi","Species")],sort:[{field:"Name",direction:"asc"}],filter:{searchField:"q",schemaUrl:h,placeholder:'Search "Taxonomy terms"',values:{},active:!1,fields:[]},pagination:{page:1,pageSize:20,totalCount:5,totalPages:1},bulkActions:[],slots:{},emptyText:"No taxonomy terms found"},u=(e,s)=>({name:`Search__${e}`,id:`Form_SearchForm_Search__${e}`,type:"text",schemaType:"Text",component:null,title:s,readOnly:!1,disabled:!1,data:[]}),T={id:h,schema:{fields:[u("q","General search"),u("Name","Name"),u("TypeName","Type name")]},state:{fields:[]}},_t={title:"Chrome/Grid/GridTable",component:$,decorators:[F],parameters:{layout:"fullscreen",chrome:{path:"/taxonomy",responses:{[`${t}/rows`]:{body:y},[h]:{body:T}}},docs:{description:{component:"A GridField grid over the rows endpoint: the toolbar with the search box and its search options button, the table and the pager. The search options button opens the filter panel over the rows, below the search box and lined up with its end."}}},args:{id:"Form_EditForm_terms",name:"terms",title:null,rowsUrl:`${t}/rows`,toolbar:"control",showFirstLoad:!1,onFirstLoad:()=>{}}},i={},n={parameters:{chrome:{responses:{[`${t}/rows`]:{body:{...y,pagination:{page:2,pageSize:5,totalCount:14,totalPages:3}}}}}}},m={play:async({canvasElement:e})=>{(await g(()=>e.querySelector('button[aria-label="Search options"]'),"the search options button")).click(),await g(()=>e.ownerDocument.querySelector("#Form_EditForm_terms_filters input"),"the open filter panel")}},l={parameters:{chrome:{path:"/taxonomy?grid[terms][filter][Name]=K&grid[terms][filter][TypeName]=Species"},docs:{description:{story:"The applied filters as removable tags under the toolbar, while the filter panel is closed."}}}},r="admin/global-content/blocks/EditForm/field/blocks",b=[{id:11,title:"Opening quote",type:"Content",icon:"font-icon-block-content",summary:"Kia ora koutou katoa, nau mai haere mai ki tō mātou paetukutuku.",status:"draft"},{id:12,title:"Our team",type:"Banner",icon:"font-icon-block-banner",summary:"He tino rawe nga poraka ihirangi, ka whakawhirinakihia puta noa i Aotearoa me te Ao.",status:null},{id:13,title:"Contact form",type:"Form",icon:"font-icon-block-form",summary:null,status:"modified"},{id:14,title:"Footer links",type:"Content",icon:"font-icon-block-content",summary:"Find us on social media.",status:null}],k=e=>[{type:"link",name:"edit",title:"Edit",url:`${w()}${r}/item/${e}/edit`,icon:"edit"},{type:"action",name:"deleterecord",title:"Delete",method:"POST",url:`${r}/actions/deleterecord`,args:{RecordID:e},confirm:"Are you sure you want to delete this record?",icon:"trash"}],f={grid:{name:"blocks",title:null,modelClass:"DNADesign\\Elemental\\Models\\BaseElement",pluralName:"Blocks",readonly:!1,layout:"rows",links:{self:`${r}/rows`}},columns:[{name:"GlobalContentEditorPreview",title:"Summary",sortable:!1,actions:!1,cell:null},{name:"Actions",title:null,sortable:!1,actions:!0,cell:null}],rows:b.map(e=>({id:e.id,title:e.title,cells:{},actions:k(e.id),display:{icon:e.icon,iconLabel:e.type,summary:e.summary,thumbnail:null,status:e.status}})),sort:[],filter:null,pagination:{page:1,pageSize:20,totalCount:b.length,totalPages:1},bulkActions:[],slots:{},emptyText:"No items found"},a={args:{id:"Form_EditForm_blocks",name:"blocks",rowsUrl:`${r}/rows`},parameters:{chrome:{path:"/global-content",responses:{[`${r}/rows`]:{body:f}}}}},p={args:a.args,parameters:{chrome:{path:"/global-content",responses:{[`${r}/rows`]:{body:{...f,pagination:{page:2,pageSize:4,totalCount:10,totalPages:3}}}}}}},c={parameters:{chrome:{responses:{[`${t}/rows`]:{body:{...y,rows:[],pagination:{page:1,pageSize:20,totalCount:0,totalPages:0}}}}}}},d={parameters:{chrome:{responses:{[`${t}/rows`]:{status:500,body:{message:"The server could not read the rows"}}}}}},vt=["Default","SeveralPages","SearchOptionsOpen","FiltersApplied","ContentLibraryRows","ContentLibraryRowsSeveralPages","Empty","LoadFailed"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            pagination: {
              page: 2,
              pageSize: 5,
              totalCount: 14,
              totalPages: 3
            }
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('button[aria-label="Search options"]'), 'the search options button')).click();
    await waitFor(() => canvasElement.ownerDocument.querySelector('#Form_EditForm_terms_filters input'), 'the open filter panel');
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      path: '/taxonomy?grid[terms][filter][Name]=K&grid[terms][filter][TypeName]=Species'
    },
    docs: {
      description: {
        story: 'The applied filters as removable tags under the toolbar, while the filter panel is closed.'
      }
    }
  }
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'Form_EditForm_blocks',
    name: 'blocks',
    rowsUrl: \`\${libraryUrl}/rows\`
  },
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: libraryRows
        }
      }
    }
  }
}`,...a.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: ContentLibraryRows.args,
  parameters: {
    chrome: {
      path: '/global-content',
      responses: {
        [\`\${libraryUrl}/rows\`]: {
          body: {
            ...libraryRows,
            pagination: {
              page: 2,
              pageSize: 4,
              totalCount: 10,
              totalPages: 3
            }
          }
        }
      }
    }
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          body: {
            ...rows,
            rows: [],
            pagination: {
              page: 1,
              pageSize: 20,
              totalCount: 0,
              totalPages: 0
            }
          }
        }
      }
    }
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [\`\${gridUrl}/rows\`]: {
          status: 500,
          body: {
            message: 'The server could not read the rows'
          }
        }
      }
    }
  }
}`,...d.parameters?.docs?.source}}};export{a as ContentLibraryRows,p as ContentLibraryRowsSeveralPages,i as Default,c as Empty,l as FiltersApplied,d as LoadFailed,m as SearchOptionsOpen,n as SeveralPages,vt as __namedExportsOrder,_t as default};
