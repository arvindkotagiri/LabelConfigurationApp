import React, { ReactNode, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    ShellBar,
    Avatar,
    Button,
    Text,
    SideNavigation,
    SideNavigationItem,
    Bar,
    UserMenu,
    UserMenuAccount,
    UserMenuItem,
} from "@ui5/webcomponents-react";

import { ShellBarItem } from "@ui5/webcomponents-react";
import { ShellBarSearch } from "@ui5/webcomponents-react";

// Icons
import "@ui5/webcomponents-icons/dist/tags.js";
import "@ui5/webcomponents-icons/dist/shipping-status.js";
import "@ui5/webcomponents-icons/dist/product.js";
import "@ui5/webcomponents-icons/dist/appointment.js";
import "@ui5/webcomponents-icons/dist/receipt.js";
import "@ui5/webcomponents-icons/dist/supplier.js";
// import "@ui5/webcomponents-icons/dist/file-text.js";
import "@ui5/webcomponents-icons/dist/home.js";
import "@ui5/webcomponents-icons/dist/grid.js";
import "@ui5/webcomponents-icons/dist/inspection.js";
import "@ui5/webcomponents-icons/dist/sys-help.js";

type Props = {
    children: ReactNode;
    user?: {
        name: string;
        role: string; // "configurator" | "viewer"
        email: string;
    };
};

export function AppLayout({
    children,
    user = { name: "Default User", role: "Viewer", email: "temp@test.com"},
}: Props) {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    user = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!) : user;
    const selectedKey = useMemo(() => {
        const p = location.pathname;
        if (p.startsWith("/determination")) return "determination";
        if (p.startsWith("/labelConfigurator")) return "labelConfigurator";
        if (p.startsWith("/inboundDelivery")) return "inboundDelivery";
        if (p.startsWith("/outboundDelivery")) return "outboundDelivery";
        if (p.startsWith("/packing")) return "packing";
        if (p.startsWith("/picking")) return "picking";
        if (p.startsWith("/receiving")) return "receiving";
        return "dashboard";
    }, [location.pathname]);

    return (
        <div className="h-screen w-screen overflow-hidden bg-[var(--sapBackgroundColor)]">
            {/* ===== Shell Bar ===== */}
            <div className="sticky top-0 z-50">

                <ShellBar
                    primaryTitle="Label Config"
                    startButton={<Button accessibleName="Tags" icon="tags" tooltip="Tags" />}
                    onProfileClick={(e) => {
                        setOpen(true);
                    }}
                    profile={
                        <Avatar id="userMenuOpener" />
                    }
                >

                </ShellBar>
                <UserMenu
                    open={open}
                    opener="userMenuOpener"
                    onClose={() => {
                        setOpen(false);
                    }}
                    accounts={
                    <>
                    <UserMenuAccount avatarInitials={user.name?.slice(0, 2).toUpperCase() || "U"} selected subtitleText={`${user.email}`} titleText={`${user.name}`} />
                    </>
                    }
                    onAvatarClick={function qK() { }}
                    onChangeAccount={function qK() { }}
                    onEditAccountsClick={function qK() { }}
                    onItemClick={function qK() { }}
                    onManageAccountClick={function qK() { }}
                    onOpen={function qK() { }}
                    onSignOutClick={function qK() { }}
                >
                </UserMenu>
            </div>

            {/* ===== Body: Side Nav + Content ===== */}
            {/* ===== Body: Side Nav + Content ===== */}
            <div className="h-screen grid grid-cols-[16rem_1fr] min-w-0">
                <aside className="bg-white border-r border-black/10 min-w-0 ">
                    <SideNavigation
                        style={{ height: "100%", width: "100%" }}
                        onSelectionChange={(e: any) => {
                            const key = e.detail.item?.dataset?.key;
                            if (key === "dashboard") navigate("/dashboard");
                            if (key === "labelConfigurator") navigate("/labelConfigurator");
                            if (key === "determination") navigate("/determination");
                            if (key === "inboundDelivery") navigate("/inboundDelivery");
                            if (key === "outboundDelivery") navigate("/outboundDelivery");
                            if (key === "packing") navigate("/packing");
                            if (key === "picking") navigate("/picking");
                            if (key === "receiving") navigate("/receiving");
                        }}
                    >
                        <SideNavigationItem
                            icon="home"
                            text="Dashboard"
                            selected={selectedKey === "dashboard"}
                            data-key="dashboard"
                        />
                        <SideNavigationItem
                            icon="grid"
                            text="Label Configurator"
                            selected={selectedKey === "labelConfigurator"}
                            data-key="labelConfigurator"
                        />
                        <SideNavigationItem
                            icon="inspection"
                            text="Determination Test"
                            selected={selectedKey === "determination"}
                            data-key="determination"
                        />
                        <SideNavigationItem
                            icon="shipping-status"
                            text="Inbound Delivery"
                            selected={selectedKey === "inboundDelivery"}
                            data-key="inboundDelivery"
                        />
                        <SideNavigationItem
                            icon="supplier"
                            text="Outbound Delivery"
                            selected={selectedKey === "outboundDelivery"}
                            data-key="outboundDelivery"
                        />
                        <SideNavigationItem
                            icon="product"
                            text="Packing"
                            selected={selectedKey === "packing"}
                            data-key="packing"
                        />
                        <SideNavigationItem
                            icon="appointment"
                            text="Picking"
                            selected={selectedKey === "picking"}
                            data-key="picking"
                        />
                        <SideNavigationItem
                            icon="receipt"
                            text="Receiving"
                            selected={selectedKey === "receiving"}
                            data-key="receiving"
                        />
                    </SideNavigation>
                </aside>

                <section className="min-w-0 bg-[var(--sapBackgroundColor)] overflow-auto">
                    <main className="h-full overflow-auto min-w-0">
                        <div className="w-full min-w-0">{children}</div>
                    </main>
                </section>
            </div>
        </div>
    );
}