<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use App\Models\AssetAssignment;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class AssetAssignmentController extends Controller
{
    /**
     * Display asset assignments.
     */
    public function index()
    {
        $tenantId = auth()->user()->tenant_id;

        // Assignment history
        $assignments = AssetAssignment::with([
            'asset',
            'employee.user',
        ])
            ->whereHas('asset', function ($query) use ($tenantId) {
                $query->where('tenant_id', $tenantId);
            })
            ->latest()
            ->get();

        // Only available assets
        $assets = Asset::where('tenant_id', $tenantId)
            ->where('status', 'available')
            ->orderBy('name')
            ->get([
                'id',
                'asset_no',
                'name',
            ]);

        // Employees with linked user names
        $employees = Employee::with('user:id,name')
            ->where('tenant_id', $tenantId)
            ->orderBy('employee_no')
            ->get([
                'id',
                'user_id',
                'employee_no',
            ]);

        return Inertia::render('Assets/Assignments/Index', [
            'assignments' => $assignments,
            'assets' => $assets,
            'employees' => $employees,
        ]);
    }

    /**
     * Assign an asset to an employee.
     */
    public function store(Request $request)
    {
        $tenantId = auth()->user()->tenant_id;

        $validated = $request->validate([
            'asset_id' => [
                'required',
                Rule::exists('assets', 'id')
                    ->where('tenant_id', $tenantId)
                    ->where('status', 'available'),
            ],

            'employee_id' => [
                'required',
                Rule::exists('employees', 'id')
                    ->where('tenant_id', $tenantId),
            ],

            'assigned_date' => [
                'required',
                'date',
            ],

            'condition_out' => [
                'nullable',
                'string',
                'max:255',
            ],
        ]);

        DB::transaction(function () use ($validated, $tenantId) {

            $asset = Asset::where('tenant_id', $tenantId)
                ->where('status', 'available')
                ->lockForUpdate()
                ->findOrFail($validated['asset_id']);

            AssetAssignment::create([
                'asset_id' => $asset->id,
                'employee_id' => $validated['employee_id'],
                'assigned_date' => $validated['assigned_date'],
                'condition_out' => $validated['condition_out'] ?? null,
                'status' => 'assigned',
            ]);

            $asset->update([
                'status' => 'assigned',
            ]);
        });

        return redirect()->back()
            ->with('success', 'Asset assigned successfully.');
    }

    /**
     * Return an assigned asset.
     */
    public function returnAsset(
        Request $request,
        AssetAssignment $assetAssignment
    ) {
        $tenantId = auth()->user()->tenant_id;

        // Verify the assignment belongs to this tenant
        abort_unless(
            $assetAssignment->asset->tenant_id == $tenantId,
            403
        );

        $validated = $request->validate([
            'returned_date' => [
                'required',
                'date',
            ],

            'condition_in' => [
                'nullable',
                'string',
                'max:255',
            ],
        ]);

        DB::transaction(function () use (
            $assetAssignment,
            $validated
        ) {
            $assignment = AssetAssignment::with('asset')
                ->lockForUpdate()
                ->findOrFail($assetAssignment->id);

            if ($assignment->status !== 'assigned') {
                abort(422, 'This asset has already been returned.');
            }

            $assignment->update([
                'returned_date' => $validated['returned_date'],
                'condition_in' => $validated['condition_in'] ?? null,
                'status' => 'returned',
            ]);

            // Make the asset available again
            $assignment->asset->update([
                'status' => 'available',
            ]);
        });

        return redirect()->back()
            ->with('success', 'Asset returned successfully.');
    }
}
