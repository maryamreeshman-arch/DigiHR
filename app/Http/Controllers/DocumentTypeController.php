<?php

namespace App\Http\Controllers;

use App\Models\DocumentType;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class DocumentTypeController extends Controller
{
    public function index()
    {
        $documentTypes = DocumentType::where('tenant_id', auth()->user()->tenant_id)
            ->latest()
            ->get();

        return Inertia::render('Documents/DocumentTypes/Index', [
            'documentTypes' => $documentTypes,
        ]);
    }

    public function store(Request $request)
    {
        $tenantId = auth()->user()->tenant_id;

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => [
                'required',
                'string',
                'max:100',
                Rule::unique('document_types', 'code')
                    ->where('tenant_id', $tenantId),
            ],
            'requires_expiry' => ['required', 'boolean'],
        ]);

        DocumentType::create([
            ...$validated,
            'tenant_id' => $tenantId,
        ]);

        return redirect()->back()->with('success', 'Document type created successfully.');
    }

    public function update(Request $request, DocumentType $documentType)
    {
        $this->authorizeTenant($documentType);

        $tenantId = auth()->user()->tenant_id;

        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => [
                'required',
                'string',
                'max:100',
                Rule::unique('document_types', 'code')
                    ->where('tenant_id', $tenantId)
                    ->ignore($documentType->id),
            ],
            'requires_expiry' => ['required', 'boolean'],
        ]);

        $documentType->update($validated);

        return redirect()->back()->with('success', 'Document type updated successfully.');
    }

    public function destroy(DocumentType $documentType)
    {
        $this->authorizeTenant($documentType);

        $documentType->delete();

        return redirect()->back()->with('success', 'Document type deleted successfully.');
    }

    private function authorizeTenant(DocumentType $documentType): void
    {
        abort_unless(
            $documentType->tenant_id === auth()->user()->tenant_id,
            403
        );
    }
}
