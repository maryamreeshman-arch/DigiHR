<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\AssetMaintenance;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AssetMaintenanceController extends Controller
{
    /**
     * Display asset maintenance records.
     */
    public function index()
    {
        $tenantId = auth()->user()->tenant_id;

        $maintenances = AssetMaintenance::with('asset')
            ->where('tenant_id', $tenantId)
            ->latest('maintenance_date')
            ->get();

        $assets = Asset::where('tenant_id', $tenantId)
            ->orderBy('name')
            ->get([
                'id',
                'asset_no',
                'name',
            ]);

        return Inertia::render('Assets/Maintenance/Index', [
            'maintenances' => $maintenances,
            'assets' => $assets,
        ]);
    }

    /**
     * Store a maintenance record.
     */
    public function store(Request $request)
    {
        $tenantId = auth()->user()->tenant_id;

        $validated = $request->validate([
            'asset_id' => [
                'required',
                Rule::exists('assets', 'id')
                    ->where('tenant_id', $tenantId),
            ],

            'maintenance_date' => [
                'required',
                'date',
            ],

            'type' => [
                'required',
                Rule::in(['Repair', 'Service', 'Inspection']),
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'cost' => [
                'required',
                'numeric',
                'min:0',
            ],

            'vendor' => [
                'nullable',
                'string',
                'max:255',
            ],

            'next_due_date' => [
                'nullable',
                'date',
                'after_or_equal:maintenance_date',
            ],
        ]);

        AssetMaintenance::create([
            ...$validated,
            'tenant_id' => $tenantId,
        ]);

        return redirect()->back()
            ->with('success', 'Maintenance record created successfully.');
    }

    /**
     * Update a maintenance record.
     */
    public function update(
        Request $request,
        AssetMaintenance $assetMaintenance
    ) {
        $tenantId = auth()->user()->tenant_id;

        abort_unless(
            $assetMaintenance->tenant_id == $tenantId,
            403
        );

        $validated = $request->validate([
            'asset_id' => [
                'required',
                Rule::exists('assets', 'id')
                    ->where('tenant_id', $tenantId),
            ],

            'maintenance_date' => [
                'required',
                'date',
            ],

            'type' => [
                'required',
                Rule::in(['Repair', 'Service', 'Inspection']),
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'cost' => [
                'required',
                'numeric',
                'min:0',
            ],

            'vendor' => [
                'nullable',
                'string',
                'max:255',
            ],

            'next_due_date' => [
                'nullable',
                'date',
                'after_or_equal:maintenance_date',
            ],
        ]);

        $assetMaintenance->update($validated);

        return redirect()->back()
            ->with('success', 'Maintenance record updated successfully.');
    }

    /**
     * Delete a maintenance record.
     */
    public function destroy(AssetMaintenance $assetMaintenance)
    {
        $tenantId = auth()->user()->tenant_id;

        abort_unless(
            $assetMaintenance->tenant_id == $tenantId,
            403
        );

        $assetMaintenance->delete();

        return redirect()->back()
            ->with('success', 'Maintenance record deleted successfully.');
    }
}
