import Sidebar from "./Components/Task1";
import Sidebars from "./Components/Task2";
import "./App.css";
import CollapsibleSidebar from "./Components/Task3";
import NavigationPanel from "./Components/Task4";
import StickyScrollFooter from "./Components/Task5";
import NotificationManager from "./Components/Task6";
import AutoHideBanner from "./Components/Task7";
import FloatingActionButton from "./Components/Task8";
import IconWithTooltip from "./Components/Task9";
import TooltipIcon from "./Components/Task10";
import SimpleDropdown from "./Components/Task11";
import Dropdown from "./Components/Task12";
import DropdownWithArrow from "./Components/Task13";
import ToggleIcon from "./Components/Task14";
import OverlayManager from "./Components/Task15";
import CardList from "./Components/Task16";
import HoverCards from "./Components/Task17";
import SelectableCards from "./Components/Task18";
import ToggleSelectCards from "./Components/Task19";
import CardSelectionWithDetails from "./Components/Task20";
import ViewToggler from "./Components/Task21";
import CardCountDisplay from "./Components/Task22";
import CategoryFilter from "./Components/Task23";
import FilterDashboard from "./Components/Task25";
import FilterView from "./Components/Task26";
import LoadingDashboard from "./Components/Task27";
import ContentLoader from "./Components/Task28";
import ItemManager from "./Components/Task29";
import AnimatedList from "./Components/Task30";
import FloatingLabelInput from "./Components/Task31";
import StylishInput from "./Components/Task32";
import HelperInput from "./Components/Task33";
import BlurValidation from "./Components/Task34";
import SingleFileForm from "./Components/Task35";
import PasswordField from "./Components/Task36";
import PasswordWithStrength from "./Components/Task37";
import SimpleForms from "./Components/Task38";
import AutoClearForm from "./Components/Task39";
import DisableForm from "./Components/Task40";
import SimpleTabs from "./Components/Task41";
import StepIndicator from "./Components/Task44";
import ProgressStepper from "./Components/Task45";
import ActionWithConfirm from "./Components/Task46";
import PopupToggle from "./Components/Task47";
import LoadingAction from "./Components/Task48";
import ActionState from "./Components/Task49";
import AppLayout from "./Components/Task50";
function App() {
  return (
    <div>
      <h3>Task no 1: Create a collapsible sidebar with toggle button.</h3>
      <Sidebar />
      <hr />
      <h3>Task no 2: Show active sidebar menu item.</h3>
      <Sidebars />
      <hr />
      <h3>Task no 3: Expand and collapse submenu items.</h3>
      <CollapsibleSidebar />
      <hr />
      <h3>Task no 4: Toggle header visibility on button click.</h3>
      <NavigationPanel />
      <hr />
      <h3>Task no 5: Create a sticky footer that appears on scroll.</h3>
      <StickyScrollFooter />
      <hr />
      <h3>Task no 6: Show and hide a notification banner manually.</h3>
      <NotificationManager />
      <hr />
      <h3>Task no 7:Auto-hide notification after few seconds. </h3>
      <AutoHideBanner />
      <hr />
      <h3>Task no 8: Display a floating action button.</h3>
      <FloatingActionButton />
      <hr />
      <h3>Task no 9: Show tooltip text on icon hover.</h3>
      <IconWithTooltip icon="ℹ️" text="This is your tooltip message!" />
      <hr />
      <h3>Task no 10: Hide tooltip when mouse leaves.</h3>
      <TooltipIcon />
      <hr />
      <h3>Task no 11: Create a dropdown menu with open/close logic</h3>
      <SimpleDropdown />
      <hr />
      <h3>Task no 12: Close dropdown when clicking outside.</h3>
      <Dropdown />
      <hr />
      <h3>Task no 13: Toggle dropdown arrow icon direction.</h3>
      <DropdownWithArrow />
      <hr />
      <h3>Task no 14: Show different icons based on state.</h3>
      <ToggleIcon />
      <hr />
      <h3>
        Task no 15: Disable background interaction when overlay is active.
      </h3>
      <OverlayManager />
      <hr />
      <h3>Task no 16: Display cards from array data. </h3>
      <CardList />
      <hr />
      <h3>Task no 17: Highlight card on hover.</h3>
      <HoverCards />
      <hr />
      <h3>Task no 18: Select a card on click.</h3>
      <SelectableCards />
      <hr />
      <h3>Task no 19: Unselect previously selected card.</h3>
      <ToggleSelectCards />
      <hr />
      <h3>Task no 20: Show selected card details.</h3>
      <CardSelectionWithDetails />
      <hr />
      <h3>Task no 21: Toggle between card view and list view.</h3>
      <ViewToggler />
      <hr />
      <h3>Task no 22: 22.Display count of total cards.</h3>
      <CardCountDisplay />
      <hr />
      <h3>
        Task no 23 and 24 : Filter cards using category buttons and Highlight
        active category button..
      </h3>
      <CategoryFilter />
      <hr />
      <h3>Task no 25: Reset filters using reset button.</h3>
      <FilterDashboard />
      <hr />
      <h3>Task no 26: Show “No results found” UI when list is empty.</h3>
      <FilterView />
      <hr />
      <h3>Task no 27: Display placeholder UI while loading data.</h3>
      <LoadingDashboard />
      <hr />
      <h3>Task no 28: Replace placeholder with content after delay.</h3>
      <ContentLoader />
      <hr />
      <h3>Task no 29: Add and remove items visually from UI.</h3>
      <ItemManager />
      <hr />
      <h3>Task no 30: Animate item appearance and removal.</h3>
      <AnimatedList />
      <hr />
      <h3>Task no 31: Create floating label input fields.</h3>
      <FloatingLabelInput />
      <hr />
      <h3>Task no 32:Highlight input border on focus.</h3>
      <StylishInput />
      <hr />
      <h3>Task no 33: Show helper text while typing.</h3>
      <HelperInput />
      <hr />
      <h3>Task no 34: Show error message only after blur.</h3>
      <BlurValidation />
      <hr />
      <h3>Task no 35: Disable submit button until input is filled.</h3>
      <SingleFileForm />
      <hr />
      <h3>Task no 36: Toggle password visibility icon.</h3>
      <PasswordField />
      <hr />
      <h3>Task no 37: Display password strength text.</h3>
      <PasswordWithStrength />
      <hr />
      <h3>Task no 38: Show success message after form submit.</h3>
      <SimpleForms />
      <hr />
      <h3>Task no 39: Auto-clear success message after delay.</h3>
      <AutoClearForm />
      <hr />
      <h3>Task no 40:Disable form inputs after submission. </h3>
      <DisableForm />
      <hr />
      <h3>
        Task no 41 and 42 and 43: Create tab navigation UI and Highlight active
        tab with underline, Switch content when tab changes.
      </h3>
      <SimpleTabs />
      <hr />
      <h3>Task no 44: Create a step indicator UI.</h3>
      <StepIndicator />
      <hr />
      <h3>Task no 45: Highlight completed steps.</h3>
      <ProgressStepper />
      <hr />
      <h3>Task no 46: Show confirmation popup before action.</h3>
      <ActionWithConfirm />
      <hr />
      <h3>Task no 47: Close popup using cancel button.</h3>
      <PopupToggle />
      <hr />
      <h3>Task no 48: Show loading spinner during action.</h3>
      <LoadingAction />
      <hr />
      <h3>Task no 49: Replace spinner with success message.</h3>
      <ActionState />
      <hr />
      <h3>
        Task no 50: Reset UI to initial state.Create a collapsible sidebar with
        toggle button.
      </h3>
      <AppLayout />
      <br />
      <br />
      <br />
      <br />
    </div>
  );
}
export default App;
