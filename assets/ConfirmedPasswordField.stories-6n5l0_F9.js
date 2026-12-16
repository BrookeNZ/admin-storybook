import{w as P,F as f,a as d}from"./chrome-Ng0dxQ0J.js";import"./jsx-runtime-u17CrQMm.js";import"./iframe-DqrstsPW.js";import"./preload-helper-PPVm8Dsz.js";import"./index-8EX0xr4S.js";import"./index-_vCBwYQt.js";import"./index-CjNuCj6y.js";import"./linkContext-DwcoPIVT.js";import"./i18n-gcXbswCU.js";import"./ReloginDialog-CONU9bBV.js";import"./relogin-BmkD8zsl.js";import"./Dialog-BlvTE7mi.js";import"./Alert-CcVeVKbw.js";import"./NoticeShell-Dnx5W24n.js";import"./IconButton-CgSPqa1b.js";import"./ButtonBase-BUwrTxLR.js";import"./children-C88kILqT.js";import"./classNames-CN4lTu6a.js";import"./VisuallyHidden-BOOSNEOQ.js";import"./icons-Bu-mBxjM.js";import"./Icon-xjKScHUR.js";import"./iconSizeContext-DGmnkSTz.js";import"./focusable-A9QzpVbx.js";import"./Heading-33s2IbqJ.js";import"./Stack-CsRQMg7M.js";import"./fieldLayoutContext-a6V7Npf-.js";import"./tabStripRuleContext-DtnmPvmy.js";import"./formSchema-KvSQrg4n.js";import"./fieldProps-ChYhALkl.js";import"./Toast-BYxfT-sO.js";import"./useMergedRef-Sq_-37Z2.js";import"./LiteralField-ByeNqWcM.js";import"./Literal-CVdPwyWB.js";import"./FieldHolderParts-BcMHbRsv.js";import"./actionIcons-Dryi3mvj.js";import"./Button-CdgXuAB5.js";import"./IconLabel-gM4A6eQb.js";import"./Link-BCdmpf_v.js";import"./Tag-B4ZYehlf.js";import"./TabStrip-ALnV2Nc1.js";import"./InvalidMark-RZXAb6dB.js";import"./Text-DrCnfOFi.js";import"./CollapseButton-A-71um4s.js";import"./useLoadingDelay-PT1Kteh6.js";import"./StatusMessage-BeQ29ZGG.js";import"./FormMessages-CbK693F7.js";import"./Group-D9gpIs2C.js";import"./ChoiceMenu-CuebbtbM.js";import"./Popover-DolNIVHu.js";import"./SearchField-7MyBOxfD.js";import"./AnchoredLayer-Cz_LIXkX.js";import"./Toolbar-McXa1XMa.js";import"./SessionEndedMessage-Cp1xEhTt.js";import"./Skeleton-C7gCsTfv.js";import"./ConfirmDialog-B1nOA26F.js";import"./ErrorText-DNvNbdv_.js";import"./HtmlReadonlyField-pVUpdADS.js";import"./FieldHolder-BLXIj-E4.js";import"./Tip-BXVMoWm1.js";import"./ServerHtmlField-DT8MXLka.js";import"./ChromeFormAction-BRMETlf8.js";import"./describedBy-C2HmAjFO.js";import"./ReadonlyText-D3-Eg4Id.js";import"./MoneyField-C7LWYUuX.js";import"./plainControl-Dgog9as3.js";import"./UnsavedChangesIndicator-K7U-3W3d.js";import"./TabItem-DYnJav9I.js";import"./Textarea-DXrhbx71.js";import"./TextInput-qQUueTPz.js";import"./NumberField-Dy0D9UeA.js";import"./HiddenField-Lj7Gyqbr.js";import"./DateField-Coj2h5au.js";import"./TimeField-CTM79Yew.js";import"./DatetimeField-BIOUg63b.js";import"./CheckboxField-CLQDBI8C.js";import"./Checkbox-CAlaWl19.js";import"./SingleSelectField-COLQQNA0.js";import"./Select-BHaZkZBY.js";import"./OptionsetField-BeIhZxeA.js";import"./RadioGroup-BvBMRqrz.js";import"./ChoiceGroup-5Jpcq3BG.js";import"./CheckboxSetField-Bd73Gfqk.js";import"./CheckboxGroup-DFMDKOn2.js";import"./PermissionCheckboxSetField-lvpa6uA7.js";import"./ListboxField-BqhRP68e.js";import"./Combobox-izfdn-13.js";import"./ReadonlyField-BGVOF9o5.js";import"./LookupField-ChlPCmxf.js";import"./HeaderField-BkxiZKA3.js";import"./LabelField-7leslTFX.js";import"./StandaloneLabel-BEns2Uyj.js";import"./CompositeField-DZi2LOjk.js";import"./FieldGroup-DlUIBUWe.js";import"./ToggleCompositeField-n1L-UCO_.js";import"./Disclosure-D0lEnyrY.js";import"./Tabs-C3P0LAJQ.js";import"./MenuField-BMPnn-p5.js";import"./DataTable-CQC8iMqW.js";import"./Card-CbEmIYHW.js";import"./Pagination-DUdCe2lT.js";import"./TagList-G0JEw7xf.js";import"./Badge-BDEcipIs.js";import"./UnsavedChangesDialog-CeiLP6Ad.js";/* empty css               */const c="admin/security/users/EditForm/field/users/item/1",w=`${c}/ItemEditForm/field/Password/strength`,o=(r,t,p="")=>({key:r,id:`Form_ItemEditForm_Password_${r}`,holderId:`Form_ItemEditForm_Password_${r}_Holder`,name:`Password[${r}]`,title:t,rightTitle:p,autocomplete:"off"});function n({showOnClick:r,currentPassword:t=!1,open:p=!1,message:h}){const l=[...t?[o("_CurrentPassword","Current Password")]:[],r?o("_Password","New Password"):o("_Password","Password","If this is left blank then a random password will be automatically generated."),o("_ConfirmPassword","Confirm Password")],u=Object.fromEntries(l.map(F=>[F.key,""]));return r&&(u._PasswordFieldVisible=p?"1":""),{id:`${c}/schema/`,schema:{name:"ItemEditForm",id:"Form_ItemEditForm",action:`${c}/ItemEditForm/`,method:"POST",attributes:{},data:[],fields:[{name:"Password",id:"Form_ItemEditForm_Password",type:"text",schemaType:"Custom",component:"SilverStripe\\Forms\\ConfirmedPasswordField",componentCandidates:["SilverStripe\\Forms\\ConfirmedPasswordField","SilverStripe\\Forms\\FormField"],holderId:"Form_ItemEditForm_Password_Holder",title:null,source:null,extraClass:"confirmedpassword",description:null,rightTitle:null,leftTitle:null,readOnly:!1,disabled:!1,customValidationMessage:"",validation:r?{required:!0}:[],attributes:{},autoFocus:!1,data:{inputs:l,showOnClick:r,showOnClickTitle:"Change Password",minStrength:3,strengthUrl:w}}],actions:[]},state:{id:"ItemEditForm",fields:[{name:"Password",id:"Form_ItemEditForm_Password",value:u,message:h??null,data:[]}],messages:[]},errors:[]}}const _={strength:1,message:"Password strength: Weak",tooLow:"The password strength is too low. Please use a stronger password."},e="admin/security/users/EditForm/field/users/item/1/schema",Ft={title:"Chrome/Fields/ConfirmedPasswordField",component:f,decorators:[P],parameters:{chrome:{path:"/security/users/EditForm/field/users/item/1/edit",responses:{[e]:{body:n({showOnClick:!0})},[w]:{body:_}}},docs:{description:{component:"The framework's ConfirmedPasswordField on a member's edit form: a new password and its confirmation, behind a Change Password button for a saved member, with the current password first on the member's own profile. A new member's form shows the inputs at once and sets a random password when they are left empty."}}},args:{schemaUrl:e,headless:!0}},s={},m={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,currentPassword:!0})}}}},play:async({canvasElement:r})=>{(await d(()=>r.querySelector("button[aria-expanded]"),"the Change Password button")).click()}},a={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!1})}}}},play:async({canvasElement:r})=>{const t=await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password"),"the password input");Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value")?.set?.call(t,"secret"),t.dispatchEvent(new Event("input",{bubbles:!0})),await d(()=>r.querySelector("#Form_ItemEditForm_Password__Password_strength")?.textContent?!0:null,"the strength message")}},i={parameters:{chrome:{responses:{[e]:{body:n({showOnClick:!0,open:!0,message:{value:"Passwords don't match",type:"validation"}})}}}}},Pt=["ChangePassword","MyProfile","NewMember","PasswordsDontMatch"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            currentPassword: true
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    (await waitFor(() => canvasElement.querySelector<HTMLButtonElement>('button[aria-expanded]'), 'the Change Password button')).click();
  }
}`,...m.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: false
          })
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const input = await waitFor(() => canvasElement.querySelector<HTMLInputElement>('#Form_ItemEditForm_Password__Password'), 'the password input');
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set?.call(input, 'secret');
    input.dispatchEvent(new Event('input', {
      bubbles: true
    }));
    await waitFor(() => canvasElement.querySelector('#Form_ItemEditForm_Password__Password_strength')?.textContent ? true : null, 'the strength message');
  }
}`,...a.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    chrome: {
      responses: {
        [schemaUrl]: {
          body: passwordForm({
            showOnClick: true,
            open: true,
            message: {
              value: "Passwords don't match",
              type: 'validation'
            }
          })
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};export{s as ChangePassword,m as MyProfile,a as NewMember,i as PasswordsDontMatch,Pt as __namedExportsOrder,Ft as default};
