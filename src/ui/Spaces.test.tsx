import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useExperienceStore } from "@/spaces/store";
import { SpacesButton } from "./Spaces";

beforeEach(()=>{
 HTMLDialogElement.prototype.showModal=function(){this.setAttribute("open","");};
 HTMLDialogElement.prototype.close=function(){this.removeAttribute("open");};
 useExperienceStore.setState({hubOpen:false});
});
afterEach(()=>{useExperienceStore.setState({hubOpen:false});vi.unstubAllGlobals();});
it("opens and reopens Spaces without focusing an editable field, while search remains available",()=>{
 render(<SpacesButton/>);
 fireEvent.click(screen.getByRole("button",{name:"Spazi"}));
 const dialog=screen.getByRole("dialog",{name:"I tuoi spazi"});
 const title=within(dialog).getByRole("heading",{name:"I tuoi spazi"});
 const search=within(dialog).getByRole("searchbox",{name:"Cerca uno spazio"});
 expect(title).toHaveFocus();expect(search).not.toHaveFocus();
 act(()=>search.focus());expect(search).toHaveFocus();
 fireEvent.change(search,{target:{value:"Frane"}});
 expect(within(dialog).getByRole("button",{name:/Frane FVG/})).toBeInTheDocument();
 fireEvent.click(within(dialog).getByRole("button",{name:"Chiudi"}));
 fireEvent.click(screen.getByRole("button",{name:"Spazi"}));
 expect(title).toHaveFocus();expect(search).not.toHaveFocus();
});
