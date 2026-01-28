import { useState } from "react";
import {
  Bar,
  Button,
  Card,
  CardHeader,
  Icon,
  Text,
  Title,
  Toolbar,
  ToolbarSpacer,
} from "@ui5/webcomponents-react";

import "@ui5/webcomponents-icons/dist/person-placeholder.js";
import "@ui5/webcomponents-icons/dist/refresh.js";
import "@ui5/webcomponents-icons/dist/navigation-right-arrow.js";
import "@ui5/webcomponents-icons/dist/tags.js";

export function Dashboard() {
  const [labelCount] = useState(10);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 space-y-6">
      {/* Page Header */}
      {/* <Bar
        startContent={<Title level="H4">Dashboard</Title>}
        endContent={
          <Toolbar>
            <ToolbarSpacer />
            <Button design="Transparent" icon="refresh" />
          </Toolbar>
        }
      /> */}

      {/* KPI Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          className="w-full"
          header={
            <CardHeader
              titleText="Labels"
              className="abc"
            //   subtitleText="Active configurations"
              avatar={<Icon name="tags" />}
            />
          }
        >
          <div className="p-5 flex flex-col gap-4">
            {/* KPI Value */}
            <div className="flex items-end justify-between">
              <div>
                <div className="text-5xl font-semibold tabular-nums leading-none">
                  {labelCount}
                </div>
                <Text className="text-sm mt-1">
                  Total labels available
                </Text>
              </div>

              {/* Status */}
              <div className="rounded-full bg-black/5 px-3 py-1 text-xs font-medium">
                ACTIVE
              </div>
            </div>
          </div>
        </Card>
        <Card
          className="w-full"
          header={
            <CardHeader
              titleText="Condition Records"
            //   subtitleText="Active configurations"
              avatar={<Icon name="person-placeholder" />}
            />
          }
        >
          <div className="p-5 flex flex-col gap-4">
            {/* KPI Value */}
            <div className="flex items-end justify-between">
              <div>
                <div className="text-5xl font-semibold tabular-nums leading-none">
                  {labelCount}
                </div>
                <Text className="text-sm mt-1">
                  
                </Text>
              </div>
            </div>
          </div>
        </Card>
        <Card
          className="w-full"
          header={
            <CardHeader
              titleText="Contexts"
              avatar={<Icon name="person-placeholder" />}
            />
          }
        >
          <div className="p-5 flex flex-col gap-4">
            {/* KPI Value */}
            <div className="flex items-end justify-between">
              <div>
                <div className="text-5xl font-semibold tabular-nums leading-none">
                  {labelCount}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
