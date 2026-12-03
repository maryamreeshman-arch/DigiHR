import { Link, usePage } from '@inertiajs/react';

import {
    BriefcaseBusiness,
    Building2,
    CalendarCheck,
    ChevronDown,
    Clock,
    FileText,
    LayoutGrid,
    UserRoundCheck,
    Users,
    Wallet,
    Package,
    HandCoins,
} from 'lucide-react';

import { useEffect, useState } from 'react';
import type { ElementType } from 'react';

import { NavUser } from '@/components/nav-user';

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';

interface MenuLink {
    label: string;
    href: string;
}

interface MenuGroup {
    key: string;
    title: string;
    icon: ElementType;
    links: MenuLink[];
}

const menuGroups: MenuGroup[] = [
    {
        key: 'employees',
        title: 'Employees',
        icon: Users,
        links: [
            { label: 'Employee Profile', href: '/employees' },
            { label: 'Employment Types', href: '/employment-structure/types' },
            { label: 'Employment Statuses', href: '/employment-structure/statuses' },
            { label: 'Job Grades', href: '/employment-structure/job-grades' },
            { label: 'Job Levels', href: '/employment-structure/job-levels' },
            { label: 'Positions', href: '/employment-structure/positions' },
            { label: 'Employment History', href: '/employment-history' },
        ],
    },
    {
        key: 'organization',
        title: 'Organization',
        icon: Building2,
        links: [
            { label: 'Legal Entities', href: '/legal-entities' },
            { label: 'Companies', href: '/companies' },
            { label: 'Business Units', href: '/business-units' },
            { label: 'Branches', href: '/branches' },
            { label: 'Departments', href: '/departments' },
            { label: 'Divisions', href: '/divisions' },
            { label: 'Locations', href: '/locations' },
            { label: 'Cost Centers', href: '/cost-centers' },
        ],
    },
    {
        key: 'ats',
        title: 'ATS',
        icon: BriefcaseBusiness,
        links: [
            { label: 'Job Requisitions', href: '/job-requisitions' },
            { label: 'Job Postings', href: '/job-postings' },
            { label: 'Candidates', href: '/candidates' },
            { label: 'Candidate Contacts', href: '/candidate-contacts' },
            { label: 'Candidate Education', href: '/candidate-education' },
            { label: 'Candidate Experience', href: '/candidate-experience' },
            { label: 'Candidate Skills', href: '/candidate-skills' },
            { label: 'Applications', href: '/applications' },
            { label: 'Application Status Histories', href: '/application-status-histories' },
            { label: 'Interviews', href: '/interviews' },
            { label: 'Interviewers', href: '/interviewers' },
            { label: 'Job Offers', href: '/job-offers' },
            { label: 'Assessments', href: '/assessments' },
        ],
    },
    {
        key: 'onboarding',
        title: 'Onboarding',
        icon: UserRoundCheck,
        links: [
            { label: 'Onboarding Templates', href: '/onboarding-templates' },
            { label: 'Onboarding Tasks', href: '/onboarding-tasks' },
            { label: 'Employee Onboarding', href: '/employee-onboardings' },
            { label: 'Employee Onboarding Tasks', href: '/employee-onboarding-tasks' },
        ],
    },
    {
        key: 'attendance',
        title: 'Attendance',
        icon: Clock,
        links: [
            { label: 'Attendance', href: '/attendance' },
            { label: 'Shift Management', href: '/shifts' },
            { label: 'Employee Shift Assignment', href: '/shift-assignments' },
            { label: 'Shift Rules', href: '/shift-rules' },
            { label: 'Shift Roster', href: '/rosters' },
            { label: 'Holiday Management', href: '/holiday-calendars' },
        ],
    },
    {
        key: 'leave',
        title: 'Leave Management',
        icon: CalendarCheck,
        links: [
            { label: 'Leave Types', href: '/leave-types' },
            { label: 'Leave Policies', href: '/leave-policies' },
            { label: 'Leave Policy Rules', href: '/leave-policy-rules' },
            { label: 'Leave Balances', href: '/leave-balances' },
            { label: 'Leave Requests', href: '/leave-requests' },
        ],
    },
    {
        key: 'payroll',
        title: 'Payroll',
        icon: Wallet,
        links: [
            { label: 'Payroll Periods', href: '/payroll/periods' },
            { label: 'Payroll Rule Sets', href: '/payroll/rule-sets' },
            { label: 'Salary Components', href: '/payroll/salary-components' },
            { label: 'Salary Structures', href: '/payroll/salary-structures' },
            { label: 'Employee Salary Assignments', href: '/payroll/employee-salary-assignments' },
            { label: 'Payroll Runs', href: '/payroll/runs' },
            { label: 'Payroll Adjustments', href: '/payroll/adjustments' },
            { label: 'Payslips', href: '/payroll/payslips' },
            { label: 'Salary Advances', href: '/payroll/advances' },
        ],
    },
    {
        key: 'documents',
        title: 'Document Management',
        icon: FileText,
        links: [
            { label: 'Employee Documents', href: '/employee-documents' },
            { label: 'Document Types', href: '/document-types' },
        ],
    },
    {
        key: 'assets',
        title: 'Asset Management',
        icon: Package,
        links: [
            { label: 'Asset Categories', href: '/assets/categories' },
            { label: 'Assets', href: '/assets' },
            { label: 'Asset Assignments', href: '/assets/assignments' },
            { label: 'Asset Maintenance', href: '/assets/maintenance' },
        ],
    },
    {
        key: 'loans',
        title: 'Employee Loans',
        icon: HandCoins,
        links: [
            { label: 'Loan Applications', href: '/loans' },
        ],
    },
];

export function AppSidebar() {
    const { url } = usePage();

    const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

    const isActive = (path: string) => url.startsWith(path);

    useEffect(() => {
        const activeGroup = menuGroups.find((group) =>
            group.links.some((link) => isActive(link.href)),
        );

        if (activeGroup) {
            setOpenGroups((previous) => ({
                ...previous,
                [activeGroup.key]: true,
            }));
        }
    }, [url]);

    const subLinkClass = (path: string) =>
        `block rounded-md px-3 py-2 text-sm transition-colors ${
            isActive(path)
                ? 'bg-blue-100 font-medium text-blue-900 dark:bg-blue-900 dark:text-white'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white'
        }`;

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <div className="flex h-12 items-center px-4">
                    <span className="text-lg font-bold tracking-tight">
                        DigiHR
                    </span>
                </div>
            </SidebarHeader>

            <SidebarContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            isActive={isActive('/dashboard')}
                            tooltip="Dashboard"
                        >
                            <Link href="/dashboard">
                                <LayoutGrid />
                                <span>Dashboard</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                    <SidebarMenuItem>
                        <SidebarMenuButton
                            asChild
                            isActive={isActive('/tenants')}
                            tooltip="Tenants"
                        >
                            <Link href="/tenants">
                                <Building2 />
                                <span>Tenants</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                    {menuGroups.map((group) => {
                        const GroupIcon = group.icon;
                        const isOpen = !!openGroups[group.key];

                        return (
                            <SidebarMenuItem key={group.key}>
                                <SidebarMenuButton
                                    onClick={() =>
                                        setOpenGroups((previous) => ({
                                            ...previous,
                                            [group.key]: !previous[group.key],
                                        }))
                                    }
                                    tooltip={group.title}
                                >
                                    <GroupIcon />
                                    <span>{group.title}</span>
                                    <ChevronDown
                                        className={`ml-auto transition-transform ${
                                            isOpen ? 'rotate-180' : ''
                                        }`}
                                    />
                                </SidebarMenuButton>

                                {isOpen && (
                                    <div className="ml-6 mt-1 space-y-1">
                                        {group.links.map((link) => (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                className={subLinkClass(link.href)}
                                            >
                                                {link.label}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </SidebarMenuItem>
                        );
                    })}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter>
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
